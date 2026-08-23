package com.nova.ai;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.nova.dto.ChatRequest;
import com.nova.dto.ChatResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service("geminiService")
public class GeminiService implements AIService {

    private final String apiKey;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public GeminiService(@Value("${app.ai.gemini-key:}") String apiKey) {
        this.apiKey = apiKey;
        this.restTemplate = new RestTemplate();
        this.objectMapper = new ObjectMapper();
    }

    @Override
    public boolean isAvailable() {
        return StringUtils.hasText(apiKey);
    }

    @Override
    public ChatResponse chat(ChatRequest request, String systemPrompt) {
        if (!isAvailable()) {
            throw new IllegalStateException("Gemini API Key is not configured.");
        }

        try {
            String url = "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=" + apiKey;

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            // Construct Gemini payload
            Map<String, Object> requestBody = new HashMap<>();
            
            // Build system & user prompts combined or separated as per API
            String combinedPrompt = systemPrompt + "\n" +
                    "IMPORTANT: You MUST respond with a JSON object matching this schema:\n" +
                    "{\n" +
                    "  \"answer\": \"Detailed text response in the requested language\",\n" +
                    "  \"understood\": \"A brief summary of what you understood\",\n" +
                    "  \"signals\": [\"Signal 1\", \"Signal 2\"],\n" +
                    "  \"recommendation\": \"A clear, actionable recommendation\",\n" +
                    "  \"nextSteps\": [\"Next action 1\", \"Next action 2\"],\n" +
                    "  \"confidence\": 0.95,\n" +
                    "  \"sources\": [\"Official Source 1\"]\n" +
                    "}\n" +
                    "Do not include markdown format backticks. Return the JSON object directly.\n" +
                    "User Input: " + request.getMessage();

            Map<String, Object> part = Map.of("text", combinedPrompt);
            Map<String, Object> content = Map.of("parts", List.of(part));
            requestBody.put("contents", List.of(content));

            // Force JSON response
            Map<String, Object> genConfig = Map.of("responseMimeType", "application/json");
            requestBody.put("generationConfig", genConfig);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                List candidates = (List) response.getBody().get("candidates");
                if (candidates != null && !candidates.isEmpty()) {
                    Map candidate = (Map) candidates.get(0);
                    Map contentObj = (Map) candidate.get("content");
                    List parts = (List) contentObj.get("parts");
                    if (parts != null && !parts.isEmpty()) {
                        Map partObj = (Map) parts.get(0);
                        String text = (String) partObj.get("text");
                        
                        return objectMapper.readValue(text, ChatResponse.class);
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return ChatResponse.builder()
                .answer("Failed to connect to Gemini API.")
                .understood("Error in processing.")
                .confidence(0.0)
                .build();
    }
}
