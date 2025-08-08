package com.pictale.common.image.service;

import com.pictale.common.image.config.ImageProperties;
import com.pictale.common.image.exception.FileNotFoundException;
import com.pictale.common.image.exception.FileStorageException;
import com.pictale.common.image.model.FileType;
import com.pictale.common.image.model.ImageDeleteRequestDto;
import com.pictale.common.image.model.ImageUploadResponse;
import com.pictale.common.image.validate.ImageValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

@Service
@Transactional
@RequiredArgsConstructor
public class LocalImageServiceImpl implements ImageService {

    private final ImageProperties imageProperties;

    @Override
    public ImageUploadResponse uploadImage(MultipartFile file, FileType fileType) {
        System.out.println("유효성 검사 전 ");
        ImageValidator.validate(file, imageProperties);
        System.out.println("유효성 검사 후 ");
        String ext = StringUtils.getFilenameExtension(file.getOriginalFilename());
        System.out.println(ext);
        String uniqueName = UUID.randomUUID() + "." + ext;
        System.out.println(uniqueName);


        String saveDir = imageProperties.getBasePath() + fileType.getSubDirectory();
        System.out.println("저장 위치 " + saveDir);
        File dir = new File(saveDir);
        System.out.println("파일 만듦");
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
        return new ImageUploadResponse(fileUrl);
    }

    @Override
    public void deleteImage(ImageDeleteRequestDto dto) {
        String relative = dto.getFileName();
        String urlPrefix = imageProperties.getBaseUrl();

        if (relative.startsWith(urlPrefix)) {
            relative = relative.substring(urlPrefix.length());
        }

        String fileNameOnly = Path.of(relative).getFileName().toString();

        Path target = Path.of(imageProperties.getBasePath())
                .resolve(dto.getFileType().getSubDirectory())
                .resolve(fileNameOnly)
                .normalize();

        try {
            if (Files.notExists(target) || !Files.isRegularFile(target)) {
                throw new FileNotFoundException("해당하는 파일이 없습니다. 파일 경로: "+target);
            }
            Files.delete(target);

        } catch (IOException e) {
            throw new FileStorageException("파일 삭제 실패: " + target, e);
        }
    }

}
