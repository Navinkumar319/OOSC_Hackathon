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
@RequestMapping("/api/marine")
public class MarineController {

    @GetMapping("/conditions")
    public ResponseEntity<Map<String, Object>> getConditions(@RequestParam(required = false, defaultValue = "Rameswaram Coast") String location) {
        Map<String, Object> data = new HashMap<>();
        data.put("location", location);
        data.put("windSpeed", 22.0); // knots
        data.put("windDirection", "NE");
        data.put("waveHeight", 2.5); // meters
        data.put("wavePeriod", 9); // seconds
        data.put("safetyStatus", "CAUTION"); // SAFE, CAUTION, HIGH RISK
        data.put("seaSurfaceTemp", 28.4); // °C
        data.put("advisory", "High swell surges expected near coastal shoals. Marine warning active.");
        return ResponseEntity.ok(data);
    }

    @PostMapping("/insight")
    public ResponseEntity<Map<String, Object>> getInsight(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestParam(required = false, defaultValue = "Rameswaram Coast") String location) {
        
        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        Map<String, Object> insight = new HashMap<>();
        insight.put("status", "CAUTION");
        insight.put("reason", "A meteorological low-pressure trough is developing in the southeast Bay of Bengal.");
        insight.put("advisoryText", "Winds are currently gusting up to 25 knots. High wave surges (2.5 meters) are expected near the coast of " + location + ". Postpone deep-sea trawling; stay within 5 nautical miles from shore.");
        insight.put("activeSignals", Arrays.asList("Swell Surge Alert", "Wind Gust Warning"));
        insight.put("lastUpdated", "10 minutes ago");
        insight.put("source", "INCOIS Marine Safety & NOVA Climate Alerts");
        return ResponseEntity.ok(insight);
    }
}
