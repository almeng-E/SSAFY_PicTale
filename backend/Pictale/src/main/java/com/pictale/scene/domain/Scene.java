package com.pictale.scene.domain;

import com.pictale.place.domain.Place;
import com.pictale.scenario.domain.Scenario;
import com.pictale.sentence.domain.Sentence;
import com.pictale.timezone.domain.Timezone;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Table(name = "scenes")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Scene {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long sceneId;

    private Long sceneSeq;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "timezone_id", nullable = false)
    private Timezone timezone;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "place_id", nullable = false)
    private Place place;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "scenario_id", nullable = false)
    private Scenario scenario;

    @OneToMany(mappedBy = "scene", cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @OrderBy("sentenceSeq ASC")
    private List<Sentence> sentences = new ArrayList<>();

    public Scene(Scenario scenario, Place place, Timezone timezone, Long sceneSeq) {
        this.sceneSeq = sceneSeq;
        this.timezone = timezone;
        this.place = place;
        this.scenario = scenario;
    }

    public void updateScene(Long sceneSeq, Timezone timezone, Place place) {
        this.sceneSeq = sceneSeq;
        this.timezone = timezone;
        this.place = place;
    }

    public void setSceneSeq(Long sceneSeq) {
        this.sceneSeq = sceneSeq;
    }

}
