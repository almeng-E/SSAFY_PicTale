package com.pictale.scenario.repository;

import com.pictale.scenario.domain.Scenario;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ScenarioRepository extends JpaRepository<Scenario, Long> {

    @Override
    @NonNull
    @EntityGraph(attributePaths = {"subject", "scenes"})
    Optional<Scenario> findById(@NonNull Long id);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("delete from Scenario sc where sc.scenarioId = :scenarioId")
    void deleteByIdBulk(@Param("scenarioId") Long scenarioId);

}