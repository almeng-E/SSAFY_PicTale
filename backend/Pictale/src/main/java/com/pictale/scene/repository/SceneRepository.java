package com.pictale.scene.repository;

import com.pictale.scene.domain.Scene;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SceneRepository extends JpaRepository<Scene, Long> {
    List<Scene> findByScenario_ScenarioIdOrderBySceneSeqAsc(Long scenarioId);

    @Query("SELECT MAX(s.sceneSeq) FROM Scene s WHERE s.scenario.scenarioId = :scenarioId")
    Long findMaxSceneSeqByScenarioId(@Param("scenarioId") Long scenarioId);

    boolean existsByScenario_ScenarioIdAndSceneSeq(Long scenarioId, Long sceneSeq);

    List<Scene> findByScenario_ScenarioIdAndSceneSeqGreaterThanOrderBySceneSeqAsc(Long scenarioId, Long sceneSeq);
}
