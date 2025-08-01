package com.pictale.common.image.service;

import com.pictale.common.image.config.ImageProperties;
import com.pictale.common.image.model.FileType;
import com.pictale.common.image.model.ImageUploadResponse;
import com.pictale.common.image.validate.ImageValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LocalImageServiceImpl implements ImageService {

    private final ImageProperties imageProperties;

    @Override
    public ImageUploadResponse uploadImage(MultipartFile file, FileType fileType) {
        ImageValidator.validate(file, imageProperties);

        String ext = StringUtils.getFilenameExtension(file.getOriginalFilename());
        String uniqueName = UUID.randomUUID() + "." + ext;

        String saveDir = imageProperties.getBasePath() + fileType.getSubDirectory();
        File dir = new File(saveDir);
        if (!dir.exists()) {
            dir.mkdirs();
        }

        File destination = new File(saveDir + uniqueName);
        try {
            file.transferTo(destination);
        } catch (IOException e) {
            throw new RuntimeException("이미지 저장 실패", e);
        }

        String fileUrl = imageProperties.getBaseUrl() + fileType.getSubDirectory() + uniqueName;

        return new ImageUploadResponse(uniqueName, fileUrl);
    }
}
