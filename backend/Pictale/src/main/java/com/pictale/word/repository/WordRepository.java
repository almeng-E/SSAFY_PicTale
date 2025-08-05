package com.pictale.word.repository;

import com.pictale.word.domain.Word;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WordRepository extends JpaRepository<Word,Long> {
    List<Word> findAllByWordGroup_WordGroupId(Long wordGroupId);
    List<Word> findAllBySubject_SubjectId(Long subjectId);
    List<Word> findAllBySubject_SubjectIdAndWordGroup_WordGroupId(Long subjectId, Long wordGroupId);

}
