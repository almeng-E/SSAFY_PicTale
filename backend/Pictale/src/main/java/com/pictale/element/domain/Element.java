package com.pictale.element.domain;

import com.pictale.sentence.domain.Sentence;
import com.pictale.word.domain.Word;
import com.pictale.wordimage.domain.WordImage;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.lang.Nullable;

@Entity
@Getter
@NoArgsConstructor
@Table(name = "elements")
public class Element {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "element_id")
    private Long elementId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sentence_id", nullable = false)
    private Sentence sentence;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "word_id", nullable = false)
    private Word word;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "word_img_id", nullable = true)
    private WordImage wordImage;

    @Column(name = "word_seq", nullable = false)
    private Long wordSeq;

    public Element(Sentence sentence, Word word, Long wordSeq, @Nullable WordImage wordImage) {
        this.sentence = sentence;
        this.word = word;
        this.wordSeq = wordSeq;
        this.wordImage = wordImage;
    }

    public void setWordImage(@Nullable WordImage wordImage) {
        this.wordImage = wordImage;
    }

    public void updateWordSeq(Long wordSeq) {
        this.wordSeq = wordSeq;
    }

}