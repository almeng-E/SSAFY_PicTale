package com.pictale.common.image.controller;

import com.pictale.common.image.model.FileType;
import com.pictale.common.image.model.ImageUploadResponse;
import com.pictale.common.image.service.ImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/image")
public class ImageController {

    private final ImageService imageService;

    @PostMapping("/upload")
    public ResponseEntity<ImageUploadResponse> uploadImage(
            @RequestParam("file") MultipartFile file,
            @RequestParam("type") FileType type) {
        System.out.println("POST 호출");
        System.out.println(file.getSize());
        ImageUploadResponse response = imageService.uploadImage(file, type);
        return ResponseEntity.ok(response);
    }

}
