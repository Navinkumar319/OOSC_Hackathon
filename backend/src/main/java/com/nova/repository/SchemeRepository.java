package com.nova.repository;

import com.nova.entity.Scheme;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SchemeRepository extends JpaRepository<Scheme, Long> {
    List<Scheme> findByCategory(String category);
    List<Scheme> findByCategoryAndState(String category, String state);
    boolean existsByName(String name);
}
