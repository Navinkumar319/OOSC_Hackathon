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
@RequestMapping("/api/climate")
public class ClimateController {

    @GetMapping("/risk")
    public ResponseEntity<Map<String, Object>> getRiskStatus(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestParam(required = false, defaultValue = "Tamil Nadu") String location) {

        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        Map<String, Object> risk = new HashMap<>();
        risk.put("location", location);
        risk.put("floodRisk", "MODERATE");
        risk.put("droughtRisk", "LOW");
        risk.put("heatwaveRisk", "HIGH");
        risk.put("cycloneRisk", "LOW");
        risk.put("temperatureAnomaly", "+2.4°C");
        risk.put("warningActive", true);
        risk.put("riskDescription", "High Heatwave warnings are active. Peak temperature forecasted at 42°C for the next 48 hours. Stay hydrated and avoid outdoor labor between 11 AM and 3 PM.");
        
        return ResponseEntity.ok(risk);
    }

    @PostMapping("/prepare")
    public ResponseEntity<Map<String, Object>> getPreparationSteps(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestBody Map<String, Object> request) {

        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        String disasterType = request.getOrDefault("disasterType", "Heatwave").toString();
        String language = request.getOrDefault("language", "en").toString();
        boolean isTamil = "ta".equalsIgnoreCase(language);

        Map<String, Object> response = new HashMap<>();
        response.put("disasterType", disasterType);

        if (isTamil) {
            response.put("steps", Arrays.asList(
                    "மதியம் 12 மணி முதல் 3 மணி வரை நேரடி சூரிய ஒளியில் செல்வதைத் தவிர்க்கவும்.",
                    "உடலில் நீர்ச்சத்து குறையாமல் இருக்க அடிக்கடி தண்ணீர், இளநீர் அல்லது மோர் பருகவும்.",
                    "கால்நடைகளை நிழலான இடங்களில் கட்டி வைத்து, அவற்றிற்குப் போதிய அளவு தண்ணீர் வழங்கவும்.",
                    "வெப்பத் தளர்ச்சி அறிகுறிகள் (தலைச்சுற்றல், மயக்கம்) ஏற்பட்டால் உடனடியாக மருத்துவரை அணுகவும்."
            ));
            response.put("officialContacts", "அவசரக் கட்டுப்பாட்டு அறை: 1070 | ஆம்புலன்ஸ்: 108");
        } else {
            response.put("steps", Arrays.asList(
                    "Avoid direct sunlight exposure between 12 PM and 3 PM.",
                    "Drink plenty of water, coconut water, or buttermilk to prevent dehydration.",
                    "Tie livestock under trees/sheds and provide clean drinking water.",
                    "Seek immediate medical care if you observe heatstroke symptoms like dizziness or nausea."
            ));
            response.put("officialContacts", "Emergency Control: 1070 | State Health Helpline: 104");
        }

        response.put("source", "National Disaster Management Authority (NDMA)");
        return ResponseEntity.ok(response);
    }
}
