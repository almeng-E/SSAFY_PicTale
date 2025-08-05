package com.pictale.element.domain;

import com.pictale.sentence.domain.Sentence;
import com.pictale.word.domain.Word;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@NoArgsConstructor
@Table(name = "elements")
public class Element {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "element_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "word_id", nullable = false)
    private Word word;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sentence_id", nullable = false)
    private Sentence sentence;

    @Column(name = "word_seq", nullable = false)
    private Long wordSeq;

    public Element(Word word, Sentence sentence, Long wordSeq) {
        this.word = word;
        this.sentence = sentence;
        this.wordSeq = wordSeq;
    }

    public void updateWordSeq(Long wordSeq) {
        this.wordSeq = wordSeq;
    }

}