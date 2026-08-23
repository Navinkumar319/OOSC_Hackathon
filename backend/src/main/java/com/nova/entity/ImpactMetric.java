package com.nova.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "impact_metrics")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ImpactMetric {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String category; // e.g. "interactions", "assisted_decisions", "language_use", "people_supported"

    @Column(name = "metric_name", nullable = false)
    private String metricName; // e.g. "Farmers", "Tamil", "Water Advisory"

    @Column(name = "metric_value", nullable = false)
    private Long metricValue;

    @Column(nullable = false)
    private LocalDate date;
}
