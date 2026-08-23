package com.nova.ai;

import com.nova.dto.ChatRequest;
import com.nova.dto.ChatResponse;

public interface AIService {
    ChatResponse chat(ChatRequest request, String systemPrompt);
    boolean isAvailable();
}
