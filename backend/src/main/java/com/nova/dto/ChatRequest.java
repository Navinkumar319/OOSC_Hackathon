package com.nova.dto;

import com.nova.entity.CommunityType;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.util.Map;

@Data
public class ChatRequest {
    @NotBlank
    private String message;
    
    private CommunityType communityType;
    
    private String language; // "en", "ta"
    
    private String location;
    
    private Map<String, Object> context;
}
