package com.pictale.report.repository;

import com.pictale.report.domain.ReportContents;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ReportContentsRepository extends JpaRepository<ReportContents, Long> {
}