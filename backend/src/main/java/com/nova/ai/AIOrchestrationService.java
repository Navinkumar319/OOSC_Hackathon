package com.nova.ai;

import com.nova.dto.ChatRequest;
import com.nova.dto.ChatResponse;
import com.nova.entity.*;
import com.nova.repository.*;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AIOrchestrationService {

    private final AIService geminiService;
    private final AIService openAiService;
    private final AIService groqService;
    private final AIService mockAiService;
    private final String preferredProvider;
    
    private final AIConversationRepository conversationRepository;
    private final AIMessageRepository messageRepository;
    private final AIRecommendationRepository recommendationRepository;
    private final ImpactMetricRepository impactMetricRepository;

    public AIOrchestrationService(
            @Qualifier("geminiService") AIService geminiService,
            @Qualifier("openAiService") AIService openAiService,
            @Qualifier("groqService") AIService groqService,
            @Qualifier("mockAiService") AIService mockAiService,
            @Value("${app.ai.preferred-provider:groq}") String preferredProvider,
            AIConversationRepository conversationRepository,
            AIMessageRepository messageRepository,
            AIRecommendationRepository recommendationRepository,
            ImpactMetricRepository impactMetricRepository) {
        this.geminiService = geminiService;
        this.openAiService = openAiService;
        this.groqService = groqService;
        this.mockAiService = mockAiService;
        this.preferredProvider = preferredProvider;
        this.conversationRepository = conversationRepository;
        this.messageRepository = messageRepository;
        this.recommendationRepository = recommendationRepository;
        this.impactMetricRepository = impactMetricRepository;
    }

    private AIService getActiveProvider() {
        if ("groq".equalsIgnoreCase(preferredProvider) && groqService.isAvailable()) {
            return groqService;
        } else if ("gemini".equalsIgnoreCase(preferredProvider) && geminiService.isAvailable()) {
            return geminiService;
        } else if ("openai".equalsIgnoreCase(preferredProvider) && openAiService.isAvailable()) {
            return openAiService;
        }

        // Fallback checks
        if (groqService.isAvailable()) {
            return groqService;
        } else if (geminiService.isAvailable()) {
            return geminiService;
        } else if (openAiService.isAvailable()) {
            return openAiService;
        }
        return mockAiService;
    }

    @Transactional
    public ChatResponse processChat(User user, Long conversationId, ChatRequest request) {
        CommunityType communityType = request.getCommunityType() != null 
                ? request.getCommunityType() 
                : (user.getCommunityType() != null ? user.getCommunityType() : CommunityType.CITIZEN);
        
        request.setCommunityType(communityType);
        
        if (request.getLocation() == null) {
            request.setLocation(user.getLocation() != null ? user.getLocation() : "India");
        }
        if (request.getLanguage() == null) {
            request.setLanguage(user.getPreferredLanguage() != null ? user.getPreferredLanguage() : "en");
        }

        // 1. Resolve or Create Conversation
        AIConversation conversation;
        if (conversationId != null) {
            conversation = conversationRepository.findById(conversationId)
                    .orElseGet(() -> createNewConversation(user, communityType, request.getMessage()));
        } else {
            conversation = createNewConversation(user, communityType, request.getMessage());
        }
        
        conversation.setUpdatedAt(LocalDateTime.now());
        conversationRepository.save(conversation);

        // 2. Save User Message
        AIMessage userMessage = AIMessage.builder()
                .conversation(conversation)
                .sender(Sender.USER)
                .content(request.getMessage())
                .language(request.getLanguage())
                .build();
        messageRepository.save(userMessage);

        // 3. Assemble Prompt & Call Active AI Provider
        String systemPrompt = SystemPrompts.getPrompt(communityType);
        AIService aiProvider = getActiveProvider();
        ChatResponse chatResponse = aiProvider.chat(request, systemPrompt);

        // 4. Save AI Response Message
        AIMessage aiMessage = AIMessage.builder()
                .conversation(conversation)
                .sender(Sender.AI)
                .content(chatResponse.getAnswer())
                .language(request.getLanguage())
                .build();
        messageRepository.save(aiMessage);

        // 5. Extract & Save AI Recommendation (if confident and has recommendation details)
        if (chatResponse.getRecommendation() != null && chatResponse.getRecommendation().trim().length() > 0) {
            AIRecommendation rec = AIRecommendation.builder()
                    .user(user)
                    .category(communityType.name())
                    .title(chatResponse.getUnderstood() != null ? chatResponse.getUnderstood() : "NOVA Alert")
                    .summary(chatResponse.getAnswer().substring(0, Math.min(250, chatResponse.getAnswer().length())) + "...")
                    .recommendation(chatResponse.getRecommendation())
                    .confidence(chatResponse.getConfidence() != null ? chatResponse.getConfidence() : 0.85)
                    .source(chatResponse.getSources() != null && !chatResponse.getSources().isEmpty() 
                            ? chatResponse.getSources().get(0) 
                            : "NOVA Decision Engine")
                    .build();
            recommendationRepository.save(rec);
        }

        // 6. Update Impact Metrics for Statistics
        updateImpactMetrics(communityType, request.getLanguage());

        return chatResponse;
    }

    private AIConversation createNewConversation(User user, CommunityType type, String firstMessage) {
        String title = firstMessage.length() > 30 ? firstMessage.substring(0, 27) + "..." : firstMessage;
        return AIConversation.builder()
                .user(user)
                .communityType(type)
                .title(title)
                .build();
    }

    private void updateImpactMetrics(CommunityType type, String language) {
        try {
            // Increment total interactions
            incrementMetric("interactions", type.name());
            incrementMetric("language_use", "en".equalsIgnoreCase(language) ? "English" : "Tamil");
            incrementMetric("people_supported", type.name());
        } catch (Exception e) {
            // Fail silently so it doesn't block conversation flow
        }
    }

    private void incrementMetric(String category, String name) {
        List<ImpactMetric> metrics = impactMetricRepository.findByCategory(category);
        ImpactMetric match = metrics.stream()
                .filter(m -> m.getMetricName().equalsIgnoreCase(name))
                .findFirst()
                .orElse(null);

        if (match != null) {
            match.setMetricValue(match.getMetricValue() + 1);
            match.setDate(LocalDate.now());
            impactMetricRepository.save(match);
        } else {
            ImpactMetric newMetric = ImpactMetric.builder()
                    .category(category)
                    .metricName(name)
                    .metricValue(1L)
                    .date(LocalDate.now())
                    .build();
            impactMetricRepository.save(newMetric);
        }
    }
}
