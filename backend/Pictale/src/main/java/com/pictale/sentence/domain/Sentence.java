package com.pictale.sentence.domain;

import com.pictale.scene.domain.Scene;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Table(name = "sentences")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
public class Sentence {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long sentenceId;

    @Column(nullable = false)
    private Long sentenceSeq;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "scene_id", nullable = false)
    private Scene scene;

    public static Sentence of(Long sentenceSeq, Scene scene) {
        Sentence sentence = new Sentence();
        sentence.sentenceSeq = sentenceSeq;
        sentence.scene = scene;
        return sentence;
    }

    public void updateSentenceSeq(Long newSeq) {
        this.sentenceSeq = newSeq;
    }

}
