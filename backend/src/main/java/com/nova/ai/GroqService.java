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

@Service("groqService")
public class GroqService implements AIService {

    private final String apiKey;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public GroqService(@Value("${app.ai.groq-key:}") String apiKey) {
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
            throw new IllegalStateException("Groq API Key is not configured.");
        }

        try {
            String url = "https://api.groq.com/openai/v1/chat/completions";
            String model = "openai/gpt-oss-20b";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(apiKey);
            headers.set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36");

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
                .answer("Failed to connect to Groq API service.")
                .understood("Error in processing.")
                .confidence(0.0)
                .build();
    }

    public Map<String, Object> analyzeCropImage(byte[] imageBytes, String contentType, String cropName) {
        if (!isAvailable()) {
            throw new IllegalStateException("Groq API Key is not configured.");
        }

        try {
            String url = "https://api.groq.com/openai/v1/chat/completions";
            String model = "qwen/qwen3.6-27b";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(apiKey);
            headers.set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36");

            String base64Image = Base64.getEncoder().encodeToString(imageBytes);

            // Construct Request
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", model);
            requestBody.put("response_format", Map.of("type", "json_object"));

            List<Map<String, Object>> messages = new ArrayList<>();
            
            String textPrompt = String.format(
                    "You are an expert agricultural AI assistant. Analyze this crop leaf image for any diseases, issues, or pests. The crop type is: %s.\n\n" +
                    "IMPORTANT: You MUST respond with a JSON object matching this schema:\n" +
                    "{\n" +
                    "  \"possibleIssue\": \"Name of the disease/issue identified (or 'Healthy' if no issue)\",\n" +
                    "  \"confidence\": 0.88,\n" +
                    "  \"recommendations\": \"Clear numbered list of 2-3 recommendations or treatments\",\n" +
                    "  \"analysis\": \"A detailed description explaining what symptoms/spots were found on the leaf image\"\n" +
                    "}\n" +
                    "Do not include any markdown format backticks. Return the JSON object directly.",
                    cropName
            );

            Map<String, Object> textContent = Map.of("type", "text", "text", textPrompt);
            Map<String, Object> imageContent = Map.of(
                    "type", "image_url",
                    "image_url", Map.of("url", "data:" + contentType + ";base64," + base64Image)
            );

            Map<String, Object> userMessage = Map.of(
                    "role", "user",
                    "content", List.of(textContent, imageContent)
            );

            messages.add(userMessage);
            requestBody.put("messages", messages);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                List choices = (List) response.getBody().get("choices");
                if (choices != null && !choices.isEmpty()) {
                    Map choice = (Map) choices.get(0);
                    Map message = (Map) choice.get("message");
                    String content = (String) message.get("content");
                    
                    return objectMapper.readValue(content, Map.class);
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }
}
