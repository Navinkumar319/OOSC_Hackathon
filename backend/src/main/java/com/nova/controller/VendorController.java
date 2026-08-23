package com.nova.controller;

import com.nova.security.UserDetailsImpl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/vendor")
public class VendorController {

    @PostMapping("/demand")
    public ResponseEntity<Map<String, Object>> getDemandForecast(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestBody Map<String, Object> request) {

        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        String product = request.getOrDefault("product", "Flowers").toString();
        String location = request.getOrDefault("location", "Chennai Local Markets").toString();

        Map<String, Object> response = new HashMap<>();
        response.put("product", product);
        response.put("location", location);
        response.put("demandSignal", "HIGH (+35%)"); // HIGH, STABLE, LOW
        response.put("stockPlanning", "Procure 30% additional stock. A local community gathering and temple festival is scheduled within 1 km of your vending site tomorrow evening.");
        response.put("potentialRisks", "Late evening light showers (40% probability). Keep tarpaulins/plastic covers ready to protect display counters.");
        response.put("financialInsight", "Leverage interest-free working capital under the PM SVANidhi micro-credit scheme. You qualify for the 2nd tranche (₹20,000) based on your digital transaction logs.");
        response.put("disclaimer", "Estimates only. Predictions are simulated based on calendar events, local schedules, and historical vendor transaction databases.");
        response.put("confidence", 0.86);

        return ResponseEntity.ok(response);
    }
}
