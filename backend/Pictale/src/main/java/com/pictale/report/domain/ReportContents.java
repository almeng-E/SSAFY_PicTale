package com.pictale.report.domain;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "report_contents")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class ReportContents {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "report_content_id")
    private Long id;

    @Column(name = "report_content_name", nullable = false, length = 50)
    private String name;
}
