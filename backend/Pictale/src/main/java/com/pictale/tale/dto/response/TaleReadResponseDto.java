package com.pictale.tale.dto.response;

import java.util.List;

public record TaleReadResponseDto(
        Long taleId,
        String title,
        String authorNickname,
        String subjectName,
        String coverForList,
        TaleReadPage0Dto page0,
        List<TaleReadPageDto> pages
) {}
