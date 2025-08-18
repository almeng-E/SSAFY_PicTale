package com.pictale.scene.repository;

import com.pictale.scene.domain.Scene;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface SceneRepository extends JpaRepository<Scene, Long> {
    @Query("SELECT MAX(s.sceneSeq) FROM Scene s WHERE s.scenario.scenarioId = :scenarioId")
    Long findMaxSceneSeqByScenarioId(@Param("scenarioId") Long scenarioId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
           update Scene s
              set s.sceneSeq = s.sceneSeq + 1
            where s.scenario.scenarioId = :scenarioId
              and s.sceneSeq >= :insertSeq
           """)
    void shiftRightFrom(@Param("scenarioId") Long scenarioId,
                        @Param("insertSeq") Long insertSeq);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("update Scene sc set sc.sceneSeq = sc.sceneSeq - 1 " +
            "where sc.scenario.scenarioId = :scenarioId and sc.sceneSeq > :deletedSeq")
    void compactSeqAfterDelete(@Param("scenarioId") Long scenarioId,
                              @Param("deletedSeq") Long deletedSeq);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("delete from Scene sc where sc.scenario.scenarioId = :scenarioId")
    void deleteAllByScenarioId(@Param("scenarioId") Long scenarioId);
}
