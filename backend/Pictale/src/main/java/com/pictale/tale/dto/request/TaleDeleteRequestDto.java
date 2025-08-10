package com.pictale.tale.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class TaleDeleteRequestDto {
    private Long taleId;

    public TaleDeleteRequestDto(Long taleId) {
        this.taleId = taleId;
    }
}
