package com.pictale.wordimage.service;

import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.wordimage.dto.request.WordImageDeleteRequestDto;
import org.springframework.web.multipart.MultipartFile;

public interface WordImageService {

    // Create
    void createWordImage(Long wordId, String userEmail, MultipartFile file);

    void deleteWordImage(WordImageDeleteRequestDto wordImageDeleteRequestDto, String userEmail);

    WordDetailResponseDto getWordImage(Long wordImageId);

}
