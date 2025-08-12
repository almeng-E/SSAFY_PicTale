package com.pictale.scenario.domain;

import com.pictale.scene.domain.Scene;
import com.pictale.subject.domain.Subject;
import com.pictale.user.domain.User;
import jakarta.persistence.*;
import lombok.*;
import java.util.*;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@Table(name = "scenarios")
@AllArgsConstructor
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Scenario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "scenario_id", nullable = false)
    private Long scenarioId;

    @Column(name = "scenario_name", nullable = false, length = 50)
    private String scenarioName;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subject_id", nullable = false)
    private Subject subject;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "scenario_time", nullable = false)
    private LocalDateTime scenarioTime;

    @OneToMany(mappedBy = "scenario", cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @OrderBy("sceneSeq ASC")
    private List<Scene> scenes = new ArrayList<>();

    @PrePersist
    @PreUpdate
    public void updateTime() {
        this.scenarioTime = LocalDateTime.now();
    }

    public Scenario(String scenarioName, Subject subject, User user) {
        this.scenarioName = scenarioName;
        this.subject = subject;
        this.user = user;
    }

}