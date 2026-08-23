package com.nova.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "schemes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Scheme {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String eligibility;

    @Column(columnDefinition = "TEXT")
    private String documents; // Comma-separated or bullet list

    private String state; // "All" or a specific state

    @Column(name = "official_url")
    private String officialUrl;

    private String category; // e.g. Farmer, Student, Artisan

    @Column(columnDefinition = "TEXT")
    private String benefits;

    @Builder.Default
    @Column(nullable = false)
    private String status = "ACTIVE";

    @Builder.Default
    @Column(name = "verification_required", nullable = false)
    private Boolean verificationRequired = false;

    @Column(name = "last_verified")
    private LocalDateTime lastVerified;

    @PrePersist
    protected void onCreate() {
        lastVerified = LocalDateTime.now();
    }
}
