package com.pictale.tale.service;

import com.pictale.tale.dto.request.TaleCreateRequestDto;
import com.pictale.tale.dto.request.TaleUpdateRequestDto;
import com.pictale.tale.dto.response.TaleListResponseDto;
import com.pictale.tale.dto.response.TaleReadResponseDto;
import com.pictale.tale.dto.response.TaleResponseDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

public interface TaleService {
    Long importTaleContents(String email, Map<String, Object> payload);
    Long createTale(String email, TaleCreateRequestDto requestDto);
    Page<TaleListResponseDto> getFilteredTales(String sort, Long subjectId, Long userId, Pageable pageable);
    TaleResponseDto getTaleById(Long taleId);
    void updateTale(TaleUpdateRequestDto requestDto, String email);
    void deleteTale(Long taleId, String email, String role);
    void saveCustomCover(String email, Long taleId, MultipartFile file);
    TaleReadResponseDto getTaleForRead(Long taleId, Long currentUserId);
    Page<TaleListResponseDto> getMyTales(String email, String sort, Long subjectId, Pageable pageable);
    Page<TaleListResponseDto> getUserTalesByEmail(String email, String sort, Long subjectId, Pageable pageable);
    Page<TaleListResponseDto> getUserTalesByNickname(String nickname, String sort, Long subjectId, Pageable pageable);
}
