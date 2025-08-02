package com.pictale.scenario.repository;

import com.pictale.scenario.domain.Scenario;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ScenarioRepository extends JpaRepository<Scenario, Long> {
    @EntityGraph(attributePaths = {"subject", "scenes"})
    Optional<Scenario> findById(Long id);
}