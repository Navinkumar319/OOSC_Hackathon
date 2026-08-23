package com.nova.controller;

import com.nova.entity.CommunityProfile;
import com.nova.entity.User;
import com.nova.repository.CommunityProfileRepository;
import com.nova.repository.UserRepository;
import com.nova.security.UserDetailsImpl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserRepository userRepository;
    private final CommunityProfileRepository communityProfileRepository;

    public UserController(UserRepository userRepository,
                          CommunityProfileRepository communityProfileRepository) {
        this.userRepository = userRepository;
        this.communityProfileRepository = communityProfileRepository;
    }

    @GetMapping("/profile-details")
    public ResponseEntity<CommunityProfile> getProfileDetails(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }
        CommunityProfile profile = communityProfileRepository.findByUserId(userDetails.getId())
                .orElseGet(() -> CommunityProfile.builder()
                        .user(userRepository.findById(userDetails.getId()).orElse(null))
                        .communityType(userDetails.getCommunityType())
                        .build());
        return ResponseEntity.ok(profile);
    }

    @PutMapping("/profile-update")
    public ResponseEntity<CommunityProfile> updateProfile(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestBody Map<String, Object> updates) {
        
        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found."));

        // Update core User preferences
        if (updates.containsKey("preferredLanguage")) {
            user.setPreferredLanguage(updates.get("preferredLanguage").toString());
        }
        if (updates.containsKey("location")) {
            user.setLocation(updates.get("location").toString());
        }
        if (updates.containsKey("communityType")) {
            try {
                user.setCommunityType(com.nova.entity.CommunityType.valueOf(updates.get("communityType").toString().toUpperCase()));
            } catch (Exception e) {
                // ignore invalid enums
            }
        }
        userRepository.save(user);

        // Update or Create CommunityProfile
        CommunityProfile profile = communityProfileRepository.findByUserId(user.getId())
                .orElseGet(() -> CommunityProfile.builder().user(user).build());

        profile.setCommunityType(user.getCommunityType());
        if (updates.containsKey("occupation")) {
            profile.setOccupation(updates.get("occupation").toString());
        }
        if (updates.containsKey("location")) {
            profile.setLocation(updates.get("location").toString());
        }
        if (updates.containsKey("district")) {
            profile.setDistrict(updates.get("district").toString());
        }
        if (updates.containsKey("state")) {
            profile.setState(updates.get("state").toString());
        }
        if (updates.containsKey("crops")) {
            profile.setCrops(updates.get("crops").toString());
        }
        if (updates.containsKey("businessType")) {
            profile.setBusinessType(updates.get("businessType").toString());
        }
        if (updates.containsKey("accessibilityNeeds")) {
            profile.setAccessibilityNeeds(updates.get("accessibilityNeeds").toString());
        }

        CommunityProfile savedProfile = communityProfileRepository.save(profile);
        return ResponseEntity.ok(savedProfile);
    }
}
