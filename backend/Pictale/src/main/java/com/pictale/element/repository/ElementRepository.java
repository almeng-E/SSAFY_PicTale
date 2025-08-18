package com.pictale.element.repository;

import com.pictale.element.domain.Element;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;

public interface ElementRepository extends JpaRepository<Element, Long> {

    @Query("SELECT MAX(e.wordSeq) FROM Element e WHERE e.sentence.sentenceId = :sentenceId")
    Long findMaxWordSeqBySentenceId(@Param("sentenceId") Long sentenceId);

    @Query("SELECT e FROM Element e WHERE e.sentence.sentenceId = :sentenceId ORDER BY e.wordSeq")
    List<Element> findBySentenceIdOrderByWordSeq(@Param("sentenceId") Long sentenceId);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("update Element e set e.wordSeq = e.wordSeq - 1 " +
            "where e.sentence.sentenceId = :sentenceId and e.wordSeq > :deletedSeq")
    void compactSeqAfterDelete(@Param("sentenceId") Long sentenceId,
                              @Param("deletedSeq") Long deletedSeq);

    void deleteBySentence_SentenceId(Long sentenceId);
    void deleteBySentence_SentenceIdIn(Collection<Long> sentenceIds);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("delete from Element e where e.sentence.scene.scenario.scenarioId = :scenarioId")
    void deleteAllByScenarioId(@Param("scenarioId") Long scenarioId);

    @Query("""
           select e
           from Element e
           join fetch e.word w
           left join fetch e.wordImage wi
           where e.sentence.sentenceId in :sentenceIds
           order by e.sentence.sentenceId asc, e.wordSeq asc
           """)
    List<Element> findAllBySentenceIdsOrderBySentenceAndSeq(@Param("sentenceIds") Collection<Long> sentenceIds);

}
