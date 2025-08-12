package com.pictale.report.domain;

import com.pictale.tale.domain.Tale;
import com.pictale.user.domain.User;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "reports")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "report_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tale_id", nullable = false)
    private Tale tale;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "report_text", columnDefinition = "TEXT")
    private String reportText;

    @Column(name = "report_time", nullable = false)
    private LocalDateTime reportTime;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "report_content_id", nullable = false)
    private ReportContents reportContent;

    /**
     * 정적 팩토리 메서드
     */
    public static Report of(Tale tale, User user, String reportText, ReportContents reportContent) {
        return Report.builder()
                .tale(tale)
                .user(user)
                .reportText(reportText)
                .reportTime(LocalDateTime.now()) // 현재 시간으로 설정
                .reportContent(reportContent)
                .build();
    }
}
