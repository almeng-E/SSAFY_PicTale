package com.pictale.common.image.service;

import com.pictale.common.image.model.FileType;
import com.pictale.common.image.model.ImageUploadResponse;
import org.springframework.web.multipart.MultipartFile;

public interface ImageService {
    ImageUploadResponse uploadImage(MultipartFile file, FileType fileType);
}
