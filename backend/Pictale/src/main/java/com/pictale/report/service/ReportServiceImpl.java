package com.pictale.report.service;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.notice.sse.SseEmitterManager;
import com.pictale.report.domain.Report;
import com.pictale.report.domain.ReportContents;
import com.pictale.report.dto.request.RegistReportReqeustDto;
import com.pictale.report.dto.response.GetReportByTaleIdResponseDto;
import com.pictale.report.dto.response.GetReportResponseListDto;
import com.pictale.report.repository.ReportContentsRepository;
import com.pictale.report.repository.ReportRepository;
import com.pictale.tale.domain.Tale;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.tale.service.TaleService;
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
    private final TaleService taleService;
    private final SseEmitterManager sseEmitterManager;

    @Override
    public void registReport(String email, RegistReportReqeustDto registReportReqeustDto) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        Tale tale = taleRepository.findById(registReportReqeustDto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("잘못된 그림책 아이디입니다."));
        ReportContents reportContents = reportContentsRepository.findById(registReportReqeustDto.getReportContentId())
                .orElseThrow(() -> new IllegalArgumentException("잘못된 신고 내용입니다."));
        Report report = Report.of(tale,user, registReportReqeustDto.getReportText(),reportContents);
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
    public List<GetReportByTaleIdResponseDto> getReportByTaleId(Long taleId) {
        List<Report> reports = reportRepository.findByTaleTaleId(taleId);

        return reports.stream()
                .map(GetReportByTaleIdResponseDto::of)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteReport(Long taleId) {
        Tale tale = taleRepository.findById(taleId)
                .orElseThrow(() -> new IllegalArgumentException("잘못된 그림책 아이디입니다."));
        reportRepository.deleteReportsByTaleTaleId(taleId);
        taleService.deleteTale(taleId, tale.getUser().getEmail(), "1");
    }
}
