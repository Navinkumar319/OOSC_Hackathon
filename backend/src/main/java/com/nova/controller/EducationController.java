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
@RequestMapping("/api/education")
public class EducationController {

    @PostMapping("/explain")
    public ResponseEntity<Map<String, Object>> getExplanation(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestBody Map<String, Object> request) {

        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        String topic = request.getOrDefault("topic", "Fractions").toString();
        String language = request.getOrDefault("language", "en").toString();
        boolean isTamil = "ta".equalsIgnoreCase(language);

        Map<String, Object> response = new HashMap<>();
        response.put("topic", topic);

        if (isTamil) {
            response.put("explanation", "பின்னம் (Fraction) என்பது ஒரு முழுப் பொருளின் சரிசமமான பகுதிகளைக் குறிப்பதாகும்.");
            response.put("example", "எடுத்துக்காட்டு: உங்களிடம் ஒரு வட்ட வடிவிலான சப்பாத்தி இருக்கிறது. அதை நீங்கள் நான்கு சரிசமமான துண்டுகளாக வெட்டுகிறீர்கள். அதில் ஒரு துண்டை உங்கள் தம்பிக்குக் கொடுத்தால், நீங்கள் அவனுக்குக் கொடுத்த பங்கு 'நான்கில் ஒரு பங்கு' அல்லது 1/4 ஆகும். எஞ்சியிருக்கும் 3 துண்டுகள் 3/4 ஆகும்.");
            response.put("visualPrompt", "வட்ட வடிவிலான சப்பாத்தியை 4 ஆகப் பிரித்து 1 பகுதி வண்ணமிடப்பட்டது.");
        } else {
            response.put("explanation", "A fraction represents a numerical value that is a part of a whole. It divides a whole object into equal segments.");
            response.put("example", "Example: Suppose you have a single round Roti (bread). If you divide it into 4 equal slices and give 1 slice to your friend, you gave them 1/4 of the Roti. You have 3/4 slices left with you.");
            response.put("visualPrompt", "A circle divided into 4 quadrants, with 1 quadrant shaded.");
        }
        
        response.put("pedagogyPhase", "EXPLANATION");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/practice")
    public ResponseEntity<Map<String, Object>> getPracticeQuestion(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestBody Map<String, Object> request) {

        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        String topic = request.getOrDefault("topic", "Fractions").toString();
        String language = request.getOrDefault("language", "en").toString();
        boolean isTamil = "ta".equalsIgnoreCase(language);

        Map<String, Object> response = new HashMap<>();
        response.put("topic", topic);

        if (isTamil) {
            response.put("question", "ஒரு விவசாயி ஒரு கூடையில் உள்ள 10 தக்காளிகளில் 3 அழுகிய தக்காளிப் பழங்களை வெளியில் தூக்கிப் போடுகிறார். அவர் வீசிய தக்காளிகளின் பின்ன மதிப்பு என்ன?");
            response.put("options", Arrays.asList("A) 3/10", "B) 7/10", "C) 1/3", "D) 3/7"));
            response.put("correctAnswer", "A");
            response.put("explanation", "கூடையில் உள்ள மொத்த தக்காளி 10 (பகுதி). வீசப்பட்ட தக்காளி 3 (தொகுதி). எனவே பின்னம் 3/10.");
        } else {
            response.put("question", "A farmer picks 10 tomatoes from a crop. 3 tomatoes are spotted with blight, so he discards them. What fraction of tomatoes did he discard?");
            response.put("options", Arrays.asList("A) 3/10", "B) 7/10", "C) 1/3", "D) 3/7"));
            response.put("correctAnswer", "A");
            response.put("explanation", "Total tomatoes are 10 (denominator). Discarded tomatoes are 3 (numerator). Hence, the fraction is 3/10.");
        }

        response.put("pedagogyPhase", "PRACTICE");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/evaluate")
    public ResponseEntity<Map<String, Object>> evaluateAnswer(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestBody Map<String, Object> request) {

        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        String userAnswer = request.getOrDefault("answer", "").toString().trim();
        String correctAnswer = request.getOrDefault("correctAnswer", "A").toString().trim();
        String language = request.getOrDefault("language", "en").toString();
        boolean isCorrect = userAnswer.equalsIgnoreCase(correctAnswer);

        Map<String, Object> response = new HashMap<>();
        response.put("isCorrect", isCorrect);

        if ("ta".equalsIgnoreCase(language)) {
            response.put("feedback", isCorrect ? "மிகவும் சரி! நீங்கள் பின்னங்களின் கருத்தை நன்றாகப் புரிந்து கொண்டுள்ளீர்கள்." 
                                              : "தவறு! கூடையில் உள்ள மொத்த தக்காளிப் பழங்கள் பகுதியாக மாறும், மற்றும் நாம் விரும்பிய பழங்கள் தொகுதியாக மாறும். மீண்டும் முயற்சிக்கவும்!");
        } else {
            response.put("feedback", isCorrect ? "Excellent! Your answer is correct and you understand fractions." 
                                              : "Incorrect. Remember, the total count always becomes the denominator, and the specific count is the numerator. Try again!");
        }

        return ResponseEntity.ok(response);
    }
}
