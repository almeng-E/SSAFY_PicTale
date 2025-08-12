package com.pictale.common.response;

import lombok.Builder;

import java.util.Collections;
import java.util.List;

@Builder
public record CommonResponse<T>(
        String status,
        String message,
        List<T> items
) {
    public static <T> CommonResponse<T> success(List<T> items) {
        return new CommonResponse<>("SUCCESS", "요청이 성공적으로 처리되었습니다.", items);
    }

    public static <T> CommonResponse<T> success() {
        return new CommonResponse<>("SUCCESS", "요청이 성공적으로 처리되었습니다.", Collections.emptyList());
    }

    public static <T> CommonResponse<T> error(String message) {
        return new CommonResponse<>("ERROR", message, Collections.emptyList());
    }
}