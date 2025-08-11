package com.pictale.wordsubject.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.util.Objects;

@Embeddable
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class WordSubjectId implements Serializable {

    @Column(name = "word_id")
    private Long wordId;

    @Column(name = "subject_id")
    private Long subjectId;

    // equals, hashCode 반드시 오버라이드!
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof WordSubjectId that)) return false;
        return Objects.equals(wordId, that.wordId) && Objects.equals(subjectId, that.subjectId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(wordId, subjectId);
    }
}
