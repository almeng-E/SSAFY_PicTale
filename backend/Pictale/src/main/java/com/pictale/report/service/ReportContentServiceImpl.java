package com.pictale.report.service;

import com.pictale.report.domain.ReportContents;
import com.pictale.report.dto.response.GetReportContentListResponseDto;
import com.pictale.report.repository.ReportContentsRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
@AllArgsConstructor
public class ReportContentServiceImpl implements ReportContentService{
    private final ReportContentsRepository reportContentsRepository;


    @Override
    public List<GetReportContentListResponseDto> getReportContents() {
        List<ReportContents> reportContents = reportContentsRepository.findAll();

        return reportContents.stream()
                .map(GetReportContentListResponseDto::of)
                .collect(Collectors.toList());
    }
}
