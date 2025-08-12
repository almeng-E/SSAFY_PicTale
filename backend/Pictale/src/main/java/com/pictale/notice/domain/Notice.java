package com.pictale.notice.domain;

import com.pictale.user.domain.User;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Table(name = "notices")
public class Notice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "notice_id", nullable = false)
    private Long noticeId;

    @Column(name = "notice_text",nullable = false)
    private String noticeText;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "notice_time", nullable = false)
    private LocalDateTime noticeTime;

    public Notice(String noticeText, User user, LocalDateTime noticeTime) {
        this.noticeText = noticeText;
        this.user = user;
        this.noticeTime = noticeTime;
    }

}
