package com.nova.controller;

import com.nova.dto.AuthResponse;
import com.nova.dto.LoginRequest;
import com.nova.dto.ResetPasswordRequest;
import com.nova.dto.SignupRequest;
import com.nova.entity.CommunityProfile;
import com.nova.entity.Role;
import com.nova.entity.User;
import com.nova.repository.CommunityProfileRepository;
import com.nova.repository.UserRepository;
import com.nova.security.JwtTokenProvider;
import com.nova.security.UserDetailsImpl;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final CommunityProfileRepository communityProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    public AuthController(AuthenticationManager authenticationManager,
                          UserRepository userRepository,
                          CommunityProfileRepository communityProfileRepository,
                          PasswordEncoder passwordEncoder,
                          JwtTokenProvider tokenProvider) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.communityProfileRepository = communityProfileRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> registerUser(@Valid @RequestBody SignupRequest signupRequest) {
        if (userRepository.existsByEmail(signupRequest.getEmail())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email address already in use.");
        }

        // Create new user's account
        User user = User.builder()
                .name(signupRequest.getName())
                .email(signupRequest.getEmail())
                .passwordHash(passwordEncoder.encode(signupRequest.getPassword()))
                .phone(signupRequest.getPhone())
                .role(Role.USER) // Defaults to USER role
                .preferredLanguage(signupRequest.getPreferredLanguage() != null ? signupRequest.getPreferredLanguage() : "en")
                .communityType(signupRequest.getCommunityType())
                .location(signupRequest.getLocation())
                .build();

        User savedUser = userRepository.save(user);

        // Create empty profile corresponding to their community
        if (signupRequest.getCommunityType() != null) {
            CommunityProfile profile = CommunityProfile.builder()
                    .user(savedUser)
                    .communityType(signupRequest.getCommunityType())
                    .location(signupRequest.getLocation())
                    .build();
            communityProfileRepository.save(profile);
        }

        // Authenticate immediately and generate token
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        signupRequest.getEmail(),
                        signupRequest.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        AuthResponse res = new AuthResponse(
                jwt,
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole(),
                savedUser.getPreferredLanguage(),
                savedUser.getCommunityType(),
                savedUser.getLocation()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(res);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getEmail(),
                        loginRequest.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        AuthResponse res = new AuthResponse(
                jwt,
                userDetails.getId(),
                userDetails.getName(),
                userDetails.getEmail(),
                userDetails.getRole(),
                userDetails.getPreferredLanguage(),
                userDetails.getCommunityType(),
                userDetails.getLocation()
        );

        return ResponseEntity.ok(res);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@Valid @RequestBody ResetPasswordRequest resetPasswordRequest) {
        User user = userRepository.findByEmail(resetPasswordRequest.getEmail())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found with email: " + resetPasswordRequest.getEmail()));

        user.setPasswordHash(passwordEncoder.encode(resetPasswordRequest.getNewPassword()));
        userRepository.save(user);

        return ResponseEntity.ok().body("Password reset successfully.");
    }

    @GetMapping("/profile")
    public ResponseEntity<AuthResponse> getUserProfile(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }
        
        AuthResponse res = new AuthResponse(
                null, // No need to re-send token on profile load
                userDetails.getId(),
                userDetails.getName(),
                userDetails.getEmail(),
                userDetails.getRole(),
                userDetails.getPreferredLanguage(),
                userDetails.getCommunityType(),
                userDetails.getLocation()
        );
        return ResponseEntity.ok(res);
    }
}
