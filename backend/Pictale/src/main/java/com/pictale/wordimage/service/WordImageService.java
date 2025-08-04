package com.pictale.wordimage.service;

import com.pictale.wordimage.dto.request.WordImageDeleteRequestDto;
import com.pictale.wordimage.dto.response.WordImageDetailResponseDto;
import com.pictale.wordimage.dto.response.WordImageResponseDto;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface WordImageService {

    // Create
    void createWordImage(Long wordId, String userEmail, MultipartFile file);

    // Read - 단일 조회
    WordImageDetailResponseDto getWordImage(Long wordImageId);

    // Read - 단어별 전체 이미지 조회
    List<WordImageResponseDto> getWordImagesByWordId(Long wordId);

    void deleteWordImage(WordImageDeleteRequestDto wordImageDeleteRequestDto);

}
