package com.pictale.scenario.domain;

import com.pictale.subject.domain.Subject;
import com.pictale.user.domain.User;
import jakarta.persistence.*;
import lombok.*;
import java.util.*;
import java.time.LocalDateTime;

@Entity
@Getter
@Table(name = "scenarios")
@AllArgsConstructor
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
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

    @Column(name = "scenarios_time", nullable = false)
    private LocalDateTime scenariosTime;

    @PrePersist
    @PreUpdate
    public void updateTime() {
        this.scenariosTime = LocalDateTime.now();
    }

}