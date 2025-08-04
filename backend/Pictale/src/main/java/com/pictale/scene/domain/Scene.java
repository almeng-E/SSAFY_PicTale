package com.pictale.scene.domain;

import com.pictale.place.domain.Place;
import com.pictale.scenario.domain.Scenario;
import com.pictale.timezone.domain.Timezone;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@Table(name = "scenes")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Scene {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long sceneId;

    private int sceneSeq;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "timezone_id", nullable = false)
    private Timezone timezone;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "place_id", nullable = false)
    private Place place;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "scenario_id", nullable = false)
    private Scenario scenario;

    public Scene(int sceneSeq, Timezone timezone, Place place, Scenario scenario) {
        this.sceneSeq = sceneSeq;
        this.timezone = timezone;
        this.place = place;
        this.scenario = scenario;
    }
}
