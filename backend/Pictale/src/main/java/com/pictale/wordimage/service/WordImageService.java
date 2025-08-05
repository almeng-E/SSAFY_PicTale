package com.pictale.wordimage.service;

import com.pictale.wordimage.dto.request.WordImageDeleteRequestDto;
import com.pictale.wordimage.dto.response.WordImageDetailResponseDto;
import com.pictale.wordimage.dto.response.WordImageResponseDto;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface WordImageService {

    // Create
    void createWordImage(Long wordId, String userEmail, MultipartFile file);

    void deleteWordImage(WordImageDeleteRequestDto wordImageDeleteRequestDto, String userEmail);

}
