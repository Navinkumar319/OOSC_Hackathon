package com.nova.controller;

import com.nova.security.UserDetailsImpl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/accessibility")
public class AccessibilityController {

    @PostMapping("/simplify")
    public ResponseEntity<Map<String, Object>> simplifyText(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestBody Map<String, Object> request) {

        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        String rawText = request.getOrDefault("text", "").toString();
        String language = request.getOrDefault("language", "en").toString();
        boolean isTamil = "ta".equalsIgnoreCase(language);

        Map<String, Object> response = new HashMap<>();
        response.put("originalText", rawText);

        if (isTamil) {
            response.put("simplifiedText", "இது எளிய வடிவம்: நீங்கள் அரசாங்க உதவி பெற உங்கள் ஆதார் கார்டு, முகவரி சான்று மற்றும் வருமான சான்றிதழ் சமர்ப்பிக்க வேண்டும்.");
            response.put("bullets", Arrays.asList(
                    "ஆதார் அட்டை தேவை.",
                    "முகவரி சான்று தேவை.",
                    "வருமான சான்று தேவை."
            ));
        } else {
            response.put("simplifiedText", "Simple explanation: To qualify for government benefits, you need to submit your identity card, proof of address, and proof of family income.");
            response.put("bullets", Arrays.asList(
                    "Provide your Identity card (Aadhaar).",
                    "Provide proof of Address (Rent / Electric bill).",
                    "Provide family Income certificate."
            ));
        }

        return ResponseEntity.ok(response);
    }
}
