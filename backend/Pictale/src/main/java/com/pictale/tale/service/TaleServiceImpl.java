package com.pictale.tale.service;

import com.pictale.notice.dto.request.NoticeCreateRequestDto;
import com.pictale.notice.service.NoticeService;
import com.pictale.scenario.exception.ScenarioNotFoundException;
import com.pictale.scenario.repository.ScenarioRepository;
import com.pictale.tale.domain.Tale;
import com.pictale.tale.dto.request.TaleCreateRequestDto;
import com.pictale.tale.dto.request.TaleUpdateRequestDto;
import com.pictale.tale.dto.response.TaleListResponseDto;
import com.pictale.tale.dto.response.TaleResponseDto;
import com.pictale.tale.exception.TaleNotFoundException;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.auth.exception.UserNotFoundException;

import com.pictale.talepage.repository.TalePageRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
@Transactional
@RequiredArgsConstructor
public class TaleServiceImpl implements TaleService {

    private final ScenarioRepository scenarioRepository;
    private final TaleRepository taleRepository;
    private final TalePageRepository talePageRepository;
    private final UserRepository userRepository;
    private final NoticeService noticeService;
    private final RestTemplate restTemplate; // Bean 등록

    @Override
    public void createTale(String email, TaleCreateRequestDto requestDto) {
        userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        scenarioRepository.findById(requestDto.getScenarioId())
                .orElseThrow(ScenarioNotFoundException::new);

        // FastAPI 서버에 보낼 요청 객체 구성
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("scenario_id", requestDto.getScenarioId());
        requestBody.put("user_email", email);


        // FastAPI 호출
        // TODO : 추후 실제 URL로 수정 필요
        String fastAPI_URL = "http://fastapi:8000/api/v1/tales/generate";
        try {
            restTemplate.postForEntity(fastAPI_URL, requestBody, Void.class);
        } catch (RestClientException e) {
            throw new RuntimeException("AI 서버 호출에 실패했습니다.", e);
        }
    }

    @Override
    public Page<TaleListResponseDto> getFilteredTales(String sort, Long subjectId, Long userId, Pageable pageable) {
        return switch (sort) {
            case "popular" -> taleRepository.findPopularTales(subjectId, pageable);
            case "following" -> {
                if (userId == null)
                    throw new IllegalArgumentException("로그인 사용자만 사용 가능합니다.");
                yield taleRepository.findFollowingTales(subjectId, userId, pageable);
            }
            default -> taleRepository.findLatestTales(subjectId, pageable);
        };
    }

    @Override
    public TaleResponseDto getTaleById(Long taleId) {
        return taleRepository.findTaleDetailById(taleId)
                .orElseThrow(TaleNotFoundException::new);
    }

    @Override
    public void updateTale(TaleUpdateRequestDto requestDto, String email) {
        Tale tale = taleRepository.findById(requestDto.getTaleId())
                .orElseThrow(TaleNotFoundException::new);

        User loginUser = userRepository.findByEmail(email)
                .orElseThrow(UserNotFoundException::new);

        if (!tale.getUser().getUserId().equals(loginUser.getUserId())) {
            throw new IllegalArgumentException("본인이 작성한 그림책만 수정할 수 있습니다.");
        }

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        LocalDateTime parsedDate;
        if (requestDto.getTaleDate() == null || requestDto.getTaleDate().isBlank()) {
            parsedDate = LocalDateTime.now();
        } else {
            try {
                parsedDate = LocalDateTime.parse(requestDto.getTaleDate(), formatter);
            } catch (Exception e) {
                throw new IllegalArgumentException("날짜 형식이 올바르지 않습니다. (yyyy-MM-dd HH:mm:ss)");
            }
        }

        tale.updateTale(
                requestDto.getTaleTitle(),
                requestDto.getTaleCover(),
                requestDto.getPublish(),
                requestDto.getTaleSummary(),
                parsedDate
        );
    }

    @Override
    public void deleteTale(Long taleId, String email, String role) {
        Tale tale = taleRepository.findById(taleId)
                .orElseThrow(TaleNotFoundException::new);

        User loginUser = userRepository.findByEmail(email)
                .orElseThrow(UserNotFoundException::new);

        boolean isAdmin = "1".equals(role);
        boolean isOwner = tale.getUser().getUserId().equals(loginUser.getUserId());

        if (isAdmin && !isOwner) {
            String noticeText = "관리자가 그림책 '" + tale.getTaleTitle() + "'을 삭제했습니다.";
            String targetEmail = tale.getUser().getEmail();

            noticeService.createNotice(
                    new NoticeCreateRequestDto(noticeText, targetEmail)
            );
        } else if (!isOwner) {
            throw new IllegalArgumentException("본인이 작성한 그림책만 삭제할 수 있습니다.");
        }

        talePageRepository.deleteByTale_TaleId(taleId);
        taleRepository.delete(tale);
    }

}
