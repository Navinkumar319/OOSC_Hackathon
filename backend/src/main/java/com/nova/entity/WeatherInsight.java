package com.nova.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "weather_insights")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WeatherInsight {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String location;

    private Double temperature;

    @Column(name = "rainfall_probability")
    private Double rainfallProbability;

    private Double humidity;

    @Column(name = "risk_level")
    private String riskLevel; // e.g. SAFE, CAUTION, HIGH RISK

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
