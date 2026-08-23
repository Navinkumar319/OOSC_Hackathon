package com.nova.repository;

import com.nova.entity.MarketInsight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MarketInsightRepository extends JpaRepository<MarketInsight, Long> {
    List<MarketInsight> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<MarketInsight> findByProduct(String product);
}
