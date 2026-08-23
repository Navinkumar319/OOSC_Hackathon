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

@Service("openAiService")
public class OpenAiService implements AIService {

    private final String apiKey;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public OpenAiService(@Value("${app.ai.openai-key:}") String apiKey) {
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
            throw new IllegalStateException("OpenAI API Key is not configured.");
        }

        try {
            String url = "https://api.openai.com/v1/chat/completions";
            String model = "gpt-4o-mini";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(apiKey);

            // Construct Request
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", model);
            requestBody.put("response_format", Map.of("type", "json_object"));

            List<Map<String, String>> messages = new ArrayList<>();
            // Append instructions to return proper JSON format
            String fullSystemPrompt = systemPrompt + "\n" +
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
                    "Do not include any backticks or markdown packaging, just raw JSON.";

            messages.add(Map.of("role", "system", "content", fullSystemPrompt));
            messages.add(Map.of("role", "user", "content", request.getMessage()));
            requestBody.put("messages", messages);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                List choices = (List) response.getBody().get("choices");
                if (choices != null && !choices.isEmpty()) {
                    Map choice = (Map) choices.get(0);
                    Map message = (Map) choice.get("message");
                    String content = (String) message.get("content");
                    
                    // Parse the JSON string into ChatResponse
                    return objectMapper.readValue(content, ChatResponse.class);
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        // Return empty or fallback
        return ChatResponse.builder()
                .answer("Failed to connect to OpenAI API service.")
                .understood("Error in processing.")
                .confidence(0.0)
                .build();
    }
}
