package com.pictale.wordsubject.repository;

import com.pictale.wordsubject.domain.WordSubject;
import com.pictale.wordsubject.domain.WordSubjectId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WordSubjectRepository extends JpaRepository<WordSubject, WordSubjectId> {
    List<WordSubject> findAllBySubject_SubjectId(Long subjectId);
}
