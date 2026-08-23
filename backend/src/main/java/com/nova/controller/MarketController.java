package com.nova.controller;

import com.nova.entity.MarketInsight;
import com.nova.entity.User;
import com.nova.repository.UserRepository;
import com.nova.security.UserDetailsImpl;
import com.nova.service.MarketService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/market")
public class MarketController {

    private final MarketService marketService;
    private final UserRepository userRepository;

    public MarketController(MarketService marketService, UserRepository userRepository) {
        this.marketService = marketService;
        this.userRepository = userRepository;
    }

    @GetMapping("/prices")
    public ResponseEntity<List<Map<String, Object>>> getMarketPrices() {
        List<Map<String, Object>> prices = marketService.getMarketPrices();
        return ResponseEntity.ok(prices);
    }

    @PostMapping("/insight")
    public ResponseEntity<MarketInsight> getMarketInsight(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestParam(required = false) String product) {
        
        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found."));

        MarketInsight insight = marketService.generateMarketInsight(user, product);
        return ResponseEntity.ok(insight);
    }
}
