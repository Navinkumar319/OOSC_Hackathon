package com.nova.controller;

import com.nova.ai.AIOrchestrationService;
import com.nova.dto.ChatRequest;
import com.nova.dto.ChatResponse;
import com.nova.entity.User;
import com.nova.repository.UserRepository;
import com.nova.security.UserDetailsImpl;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    private final AIOrchestrationService orchestrationService;
    private final UserRepository userRepository;

    public AIController(AIOrchestrationService orchestrationService, UserRepository userRepository) {
        this.orchestrationService = orchestrationService;
        this.userRepository = userRepository;
    }

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestParam(required = false) Long conversationId,
            @Valid @RequestBody ChatRequest request) {
        
        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }
        
        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found."));

        ChatResponse res = orchestrationService.processChat(user, conversationId, request);
        return ResponseEntity.ok(res);
    }
}
