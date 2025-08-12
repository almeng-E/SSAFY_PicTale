package com.pictale.sentence.domain;

import com.pictale.element.domain.Element;
import com.pictale.scene.domain.Scene;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;
import java.util.ArrayList;

@Entity
@Getter
@Table(name = "sentences")
@NoArgsConstructor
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

    @Getter
    @OneToMany(mappedBy = "sentence", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Element> elements = new ArrayList<>();

    public static Sentence of(Long sentenceSeq, Scene scene) {
        Sentence sentence = new Sentence();
        sentence.sentenceSeq = sentenceSeq;
        sentence.scene = scene;
        return sentence;
    }

    public void updateSentenceSeq(Long newSeq) {
        this.sentenceSeq = newSeq;
    }

    public void setSentenceSeq(Long sentenceSeq) {
        this.sentenceSeq = sentenceSeq;
    }

}
