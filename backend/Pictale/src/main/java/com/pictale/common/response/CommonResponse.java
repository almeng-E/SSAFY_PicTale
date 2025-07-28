package com.pictale.common.response;

import lombok.Builder;
import java.util.List;

@Builder
public record CommonResponse<T>(
        String status,
        String message,
        List<T> items
) {
}