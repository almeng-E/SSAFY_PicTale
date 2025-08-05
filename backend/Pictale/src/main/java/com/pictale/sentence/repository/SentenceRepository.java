package com.pictale.sentence.repository;

import com.pictale.sentence.domain.Sentence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

//import java.util.List;
import java.util.Optional;

public interface SentenceRepository extends JpaRepository<Sentence, Long> {
    @Query("SELECT MAX(s.sentenceSeq) FROM Sentence s WHERE s.scene.sceneId = :sceneId")
    Optional<Long> findMaxSentenceSeqBySceneId(@Param("sceneId") Long sceneId);

    // 특정 scene에 속한 문장 전체 조회 - 추후 구현 예정
    // List<Sentence> findByScene_SceneIdOrderBySentenceSeq(Long sceneId);
}
