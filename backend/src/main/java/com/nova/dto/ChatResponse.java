package com.nova.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatResponse {
    private String answer;
    private String understood;
    private List<String> signals;
    private String recommendation;
    private List<String> nextSteps;
    private Double confidence;
    private List<String> sources;
}
