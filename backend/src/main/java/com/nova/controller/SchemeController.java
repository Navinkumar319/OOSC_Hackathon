package com.nova.controller;

import com.nova.entity.Scheme;
import com.nova.entity.SchemeMatch;
import com.nova.entity.User;
import com.nova.repository.SchemeRepository;
import com.nova.repository.UserRepository;
import com.nova.security.UserDetailsImpl;
import com.nova.service.SchemeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/schemes")
public class SchemeController {

    private final SchemeService schemeService;
    private final SchemeRepository schemeRepository;
    private final UserRepository userRepository;

    public SchemeController(SchemeService schemeService,
                            SchemeRepository schemeRepository,
                            UserRepository userRepository) {
        this.schemeService = schemeService;
        this.schemeRepository = schemeRepository;
        this.userRepository = userRepository;
    }

    @PostMapping("/match")
    public ResponseEntity<List<SchemeMatch>> matchSchemes(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestBody Map<String, Object> criteria) {
        
        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found."));

        List<SchemeMatch> matches = schemeService.matchSchemes(user, criteria);
        return ResponseEntity.ok(matches);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Scheme>> getAllSchemes() {
        return ResponseEntity.ok(schemeRepository.findAll());
    }
}
