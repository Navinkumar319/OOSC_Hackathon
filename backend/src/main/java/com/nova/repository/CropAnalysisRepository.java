package com.nova.repository;

import com.nova.entity.CropAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CropAnalysisRepository extends JpaRepository<CropAnalysis, Long> {
    List<CropAnalysis> findByUserIdOrderByCreatedAtDesc(Long userId);
}
