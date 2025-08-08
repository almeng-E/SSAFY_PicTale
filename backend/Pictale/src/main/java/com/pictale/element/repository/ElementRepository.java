package com.pictale.element.repository;

import com.pictale.element.domain.Element;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ElementRepository extends JpaRepository<Element, Long> {

    // 문장 ID로 모든 요소 조회
    @Query("SELECT e FROM Element e WHERE e.sentence.sentenceId = :sentenceId ORDER BY e.wordSeq")
    List<Element> findBySentenceIdOrderByWordSeq(@Param("sentenceId") Long sentenceId);
}
