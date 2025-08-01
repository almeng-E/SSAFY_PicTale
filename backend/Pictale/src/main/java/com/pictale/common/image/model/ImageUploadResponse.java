package com.pictale.common.image.model;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ImageUploadResponse {

    // 저장된 파일 이름 (UUID.jpg 등)
    private String fileName;

    // 클라이언트가 접근 가능한 URL (ex: /images/profile/UUID.jpg)
    private String fileUrl;
}
