package com.nova.repository;

import com.nova.entity.WeatherInsight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface WeatherInsightRepository extends JpaRepository<WeatherInsight, Long> {
    List<WeatherInsight> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<WeatherInsight> findByLocation(String location);
}
