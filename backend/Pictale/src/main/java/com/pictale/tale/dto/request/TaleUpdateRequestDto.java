package com.pictale.tale.dto.request;

import lombok.Getter;

@Getter
public class TaleUpdateRequestDto {
    private Long taleId;
    private String taleTitle;
    private String taleCover;
    private Boolean publish;
    private String taleSummary;
    private String taleDate;
}
