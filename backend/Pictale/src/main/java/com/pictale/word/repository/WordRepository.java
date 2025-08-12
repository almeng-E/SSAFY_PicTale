package com.pictale.word.repository;

import com.pictale.word.domain.Word;
import io.lettuce.core.dynamic.annotation.Param;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WordRepository extends JpaRepository<Word,Long> {
    List<Word> findAllByWordGroup_WordGroupId(Long wordGroupId);
    @Query("""
        SELECT ws.word 
          FROM WordSubject ws 
         WHERE ws.subject.subjectId = :subjectId
        """)
    List<Word> findAllBySubjectId(@Param("subjectId") Long subjectId);

    @Query("""
        SELECT ws.word 
          FROM WordSubject ws 
         WHERE ws.subject.subjectId = :subjectId
           AND ws.word.wordGroup.wordGroupId = :groupId
        """)
    List<Word> findAllBySubjectIdAndGroupId(@Param("subjectId") Long subjectId,
                                            @Param("groupId")   Long groupId);
}
