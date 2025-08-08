package com.pictale.common.image.validate;

import com.pictale.common.image.config.ImageProperties;
import org.springframework.web.multipart.MultipartFile;

import java.util.Locale;

public class ImageValidator {

    public static void validate(MultipartFile file, ImageProperties properties) {
        validateSize(file, properties.getMaxSize());
        validateExtension(file, properties);
    }

    private static void validateSize(MultipartFile file, long maxSize) {
        if (file.getSize() > maxSize) {
            throw new IllegalArgumentException("파일 크기가 허용된 최대 크기를 초과했습니다.");
        }
    }

    private static void validateExtension(MultipartFile file, ImageProperties properties) {
        String originalFilename = file.getOriginalFilename();
        if (originalFilename == null || !originalFilename.contains(".")) {
            throw new IllegalArgumentException("파일 확장자가 없습니다.");
        }

        String ext = originalFilename.substring(originalFilename.lastIndexOf(".") + 1).toLowerCase(Locale.ROOT);
        if (!properties.getAllowedExtensions().contains(ext)) {
            throw new IllegalArgumentException("허용되지 않은 확장자입니다: " + ext);
        }
    }
}
