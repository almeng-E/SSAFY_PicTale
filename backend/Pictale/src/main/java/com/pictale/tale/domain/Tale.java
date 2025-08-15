package com.pictale.tale.domain;

import com.pictale.scenario.domain.Scenario;
import com.pictale.subject.domain.Subject;
import com.pictale.user.domain.User;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;

@Entity
@Getter
@Table(name = "tales")
@AllArgsConstructor
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Tale {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "tale_id", nullable = false)
    private Long taleId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "scenario_id", nullable = false)
    private Scenario scenario;

    @Column(name = "tale_title", nullable = false)
    private String taleTitle;

    @Column(name = "tale_cover")
    private String taleCover;

    @Column(name = "custom_cover")
    private String customCover;

    @Column(name = "publish", nullable = false)
    @JdbcTypeCode(SqlTypes.TINYINT)
    private Boolean publish = true;

    @Column(name = "tale_summary")
    private String taleSummary;

    @Column(name = "tale_date", nullable = false)
    private LocalDateTime taleDate = LocalDateTime.now();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subject_id", nullable = false)
    private Subject subject;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "reaction_img", nullable = false)
    private String reactionImg;

    @Column(name = "tale_state", nullable = false)
    @JdbcTypeCode(SqlTypes.TINYINT)
    private Boolean taleState = true;

    @Column(name = "reaction_count",nullable = false)
    private Long reactionCount = 0L;

    public Tale(Scenario scenario, String taleTitle, String taleCover, Boolean publish,
                String taleSummary, LocalDateTime taleDate, Subject subject, User user,
                String reactionImg, Boolean taleState, Long reactionCount) {
        this.scenario = scenario;
        this.taleTitle = taleTitle;
        this.taleCover = taleCover;
        this.publish = publish;
        this.taleSummary = taleSummary;
        this.taleDate = taleDate;
        this.subject = subject;
        this.user = user;
        this.reactionImg = reactionImg;
        this.taleState = taleState;
        this.reactionCount = reactionCount;
    }

    public Tale(Scenario scenario, String title,
                Subject subject, User user, String reactionImg) {
        this.scenario = scenario;
        this.taleTitle = title;
        this.subject = subject;
        this.user = user;
        this.reactionImg = reactionImg;
    }

    public void setTaleTitle(String taleTitle) {
        this.taleTitle = taleTitle;
    }

    public void setPublish(Boolean publish) {
        this.publish = publish;
    }

    public void setTaleState(Boolean taleState) { this.taleState = taleState; }

    public void increaseReactionCount(){
        this.reactionCount += 1;
    }

    public void updateCustomCover(String path) { this.customCover = path; }

    public void updateReactionImagePath(String outputPath) {
        this.reactionImg = outputPath;
    }
}