package com.nova.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/voice")
public class VoiceController {

    @PostMapping(value = "/transcribe", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, Object>> transcribeVoice(
            @RequestParam("audio") MultipartFile audio,
            @RequestParam(value = "language", defaultValue = "en") String language) {

        // For prototype demonstration, return typical transcription based on language
        Map<String, Object> response = new HashMap<>();
        String transcription;

        if ("ta".equalsIgnoreCase(language)) {
            transcription = "நாளை மழை பெய்யுமா? நான் என்ன செய்ய வேண்டும்?";
        } else {
            transcription = "Heavy rain is expected tomorrow. What should I do?";
        }

        response.put("transcription", transcription);
        response.put("language", language);
        response.put("status", "SUCCESS");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/synthesize")
    public ResponseEntity<Map<String, Object>> synthesizeText(@RequestBody Map<String, String> request) {
        String text = request.getOrDefault("text", "Welcome to NOVA.");
        String language = request.getOrDefault("language", "en");

        Map<String, Object> response = new HashMap<>();
        // In a production setup, this would call Google TTS/Azure Speech to generate MP3.
        // For development, we return a mock success code and a base64 or static audio link.
        response.put("status", "SUCCESS");
        response.put("text", text);
        response.put("language", language);
        // Provide a public mock MP3 url or base64 stream. Let's return a base64 mock voice wave.
        response.put("audioUrl", "https://actions.google.com/sounds/v1/science_fiction/alien_creature_snarl.ogg"); // Fallback open audio
        
        return ResponseEntity.ok(response);
    }
}
