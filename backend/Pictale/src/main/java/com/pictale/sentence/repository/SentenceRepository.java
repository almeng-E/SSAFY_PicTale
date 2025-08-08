package com.pictale.sentence.repository;

import com.pictale.sentence.domain.Sentence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface SentenceRepository extends JpaRepository<Sentence, Long> {
    @Query("SELECT MAX(s.sentenceSeq) FROM Sentence s WHERE s.scene.sceneId = :sceneId")
    Optional<Long> findMaxSentenceSeqBySceneId(@Param("sceneId") Long sceneId);

    List<Sentence> findByScene_SceneIdOrderBySentenceSeqAsc(Long sceneId);

    List<Sentence> findByScene_SceneIdAndSentenceSeqGreaterThanOrderBySentenceSeqAsc(Long sceneId, Long sentenceSeq);
}
