package com.pictale.report.repository;

import com.pictale.report.domain.Report;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReportRepository extends JpaRepository<Report, Long> {
    List<Report> findByTaleTaleId(Long taleId);
    void deleteReportsByTaleTaleId(Long taleId);
}