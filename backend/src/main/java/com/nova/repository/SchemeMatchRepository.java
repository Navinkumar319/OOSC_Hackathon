package com.nova.repository;

import com.nova.entity.SchemeMatch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SchemeMatchRepository extends JpaRepository<SchemeMatch, Long> {
    List<SchemeMatch> findByUserIdOrderByCreatedAtDesc(Long userId);
}
