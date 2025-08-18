package com.pictale.sentence.repository;

import com.pictale.sentence.domain.Sentence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface SentenceRepository extends JpaRepository<Sentence, Long> {

    @Query("SELECT MAX(s.sentenceSeq) FROM Sentence s WHERE s.scene.sceneId = :sceneId")
    Optional<Long> findMaxSentenceSeqBySceneId(@Param("sceneId") Long sceneId);

    List<Sentence> findByScene_SceneIdOrderBySentenceSeqAsc(Long sceneId);

    @Query("select s.sentenceId from Sentence s where s.scene.sceneId = :sceneId")
    List<Long> findIdsBySceneId(@Param("sceneId") Long sceneId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("update Sentence s set s.sentenceSeq = s.sentenceSeq - 1 " +
            "where s.scene.sceneId = :sceneId and s.sentenceSeq > :deletedSeq")
    void compactSeqAfterDelete(@Param("sceneId") Long sceneId,
                               @Param("deletedSeq") Long deletedSeq);

    void deleteByScene_SceneId(Long sceneId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("delete from Sentence s where s.scene.scenario.scenarioId = :scenarioId")
    void deleteAllByScenarioId(@Param("scenarioId") Long scenarioId);

    @Query("""
           select s
           from Sentence s
           where s.scene.sceneId in :sceneIds
           order by s.scene.sceneId asc, s.sentenceSeq asc
           """)
    List<Sentence> findAllBySceneIdsOrderBySceneAndSeq(@Param("sceneIds") Collection<Long> sceneIds);

}
