package com.pictale.word.domain;

import com.pictale.wordgroup.domain.WordGroup;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@Table(name = "words")
@AllArgsConstructor
@NoArgsConstructor
public class Word {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "word_id")
    private Long wordId;

    @Column(name = "word", nullable = false)
    private String word;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "word_group_id", nullable = false)
    private WordGroup wordGroup;


    public static Word of(String word, WordGroup wordGroup) {
        return new Word(null, word, wordGroup);
    }

}
