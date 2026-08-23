package com.nova.controller;

import com.nova.entity.User;
import com.nova.entity.WeatherInsight;
import com.nova.repository.UserRepository;
import com.nova.security.UserDetailsImpl;
import com.nova.service.WeatherService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    private final WeatherService weatherService;
    private final UserRepository userRepository;

    public WeatherController(WeatherService weatherService, UserRepository userRepository) {
        this.weatherService = weatherService;
        this.userRepository = userRepository;
    }

    @GetMapping("/current")
    public ResponseEntity<Map<String, Object>> getCurrentWeather(@RequestParam(required = false, defaultValue = "Tamil Nadu") String location) {
        Map<String, Object> currentWeather = weatherService.getCurrentWeather(location);
        return ResponseEntity.ok(currentWeather);
    }

    @GetMapping("/forecast")
    public ResponseEntity<List<Map<String, Object>>> getForecast(@RequestParam(required = false, defaultValue = "Tamil Nadu") String location) {
        List<Map<String, Object>> forecast = weatherService.getForecast(location);
        return ResponseEntity.ok(forecast);
    }

    @PostMapping("/insight")
    public ResponseEntity<WeatherInsight> getWeatherInsight(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestParam(required = false) String location) {
        
        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found."));

        WeatherInsight insight = weatherService.generateWeatherInsight(user, location);
        return ResponseEntity.ok(insight);
    }
}
