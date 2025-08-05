package com.pictale.report.service;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.report.domain.Report;
import com.pictale.report.domain.ReportContents;
import com.pictale.report.dto.request.DoReportReqeustDto;
import com.pictale.report.dto.response.GetReportByTaleId;
import com.pictale.report.dto.response.GetReportResponseListDto;
import com.pictale.report.repository.ReportContentsRepository;
import com.pictale.report.repository.ReportRepository;
import com.pictale.tale.domain.Tale;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
@Transactional
public class ReportServiceImpl implements ReportService{
    private final UserRepository userRepository;
    private final TaleRepository taleRepository;
    private final ReportRepository reportRepository;
    private final ReportContentsRepository reportContentsRepository;
    @Override
    public void doReport(String email, DoReportReqeustDto doReportReqeustDto) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        Tale tale = taleRepository.findById(doReportReqeustDto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("잘못된 그림책 아이디입니다."));
        ReportContents reportContents = reportContentsRepository.findById(doReportReqeustDto.getReportContentId())
                .orElseThrow(() -> new IllegalArgumentException("잘못된 신고 내용입니다."));
        Report report = Report.of(tale,user, doReportReqeustDto.getReportText(),reportContents);
        reportRepository.save(report);
    }

    @Override
    public List<GetReportResponseListDto> getReportList() {
        List<Report> reports = reportRepository.findAll();

        return reports.stream()
                .map(GetReportResponseListDto::of)
                .collect(Collectors.toList());
    }

    @Override
    public List<GetReportByTaleId> getReportByTaleId(Long taleId) {
        List<Report> reports = reportRepository.findByTaleTaleId(taleId);

        return reports.stream()
                .map(GetReportByTaleId::of)
                .collect(Collectors.toList());
    }
}
