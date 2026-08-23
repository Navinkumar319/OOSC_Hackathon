package com.nova.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "market_insights")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MarketInsight {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String product;

    @Column(nullable = false)
    private String market;

    @Column(nullable = false)
    private Double price;

    private String unit; // e.g. kg, quintal, piece

    private String trend; // e.g. UP, DOWN, STABLE

    @Column(name = "ai_insight", columnDefinition = "TEXT")
    private String aiInsight;

    private String source;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
