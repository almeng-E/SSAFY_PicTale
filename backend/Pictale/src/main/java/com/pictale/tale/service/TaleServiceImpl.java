package com.pictale.tale.service;

import com.pictale.common.image.model.FileType;
import com.pictale.common.image.model.ImageDeleteRequestDto;
import com.pictale.common.image.model.ImageUploadResponse;
import com.pictale.common.image.service.ImageService;
import com.pictale.notice.dto.request.NoticeCreateRequestDto;
import com.pictale.notice.service.NoticeService;
import com.pictale.scenario.domain.Scenario;
import com.pictale.scenario.exception.ScenarioNotFoundException;
import com.pictale.scenario.repository.ScenarioRepository;
import com.pictale.subject.domain.Subject;
import com.pictale.tale.domain.Tale;
import com.pictale.tale.dto.request.TaleCreateRequestDto;
import com.pictale.tale.dto.request.TaleUpdateRequestDto;
import com.pictale.tale.dto.response.*;
import com.pictale.tale.exception.TaleNotFoundException;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.auth.exception.UserNotFoundException;

import com.pictale.talepage.domain.TalePage;
import com.pictale.talepage.repository.TalePageRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

@Service
@Transactional
@RequiredArgsConstructor
public class TaleServiceImpl implements TaleService {

    private final ScenarioRepository scenarioRepository;
    private final TaleRepository taleRepository;
    private final TalePageRepository talePageRepository;
    private final ImageService imageService;
    private final UserRepository userRepository;
    private final NoticeService noticeService;
    private final RestTemplate restTemplate;

    @Value("image.base-url")
    private String imageBaseUrl;

    @Value("spring.ai.server.url")
    private String aiServerUrl;

    @Override
    public void createTale(String email, TaleCreateRequestDto requestDto) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        Scenario scenario = scenarioRepository.findById(requestDto.getScenarioId())
                .orElseThrow(ScenarioNotFoundException::new);
        Subject subject = scenario.getSubject();

        String defaultTitle = "그림책 생성 중";
        String defaultReactionImg = imageBaseUrl + "data/uploads/reaction/reaction_table.png";

        Tale tale = new Tale(scenario, defaultTitle, subject, user, defaultReactionImg);
        Tale saved = taleRepository.save(tale);
        Long taleId = saved.getTaleId();

        // FastAPI 서버에 보낼 요청 객체 구성
        Map<String, Object> body = new HashMap<>();
        body.put("tale_id", taleId);
        body.put("scenario_id", scenario.getScenarioId());
        body.put("user_email", email);

        // FastAPI 호출
        String fastAPI_URL = aiServerUrl + "/tales/generate";
        try {
            restTemplate.postForEntity(fastAPI_URL, body, Void.class);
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

        if (requestDto.getTaleTitle() != null) {
            tale.setTaleTitle(requestDto.getTaleTitle());
        }

        if (requestDto.getPublish() != null) {
            Boolean val = requestDto.getPublish();
            tale.setPublish(val);
        }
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

    @Transactional(readOnly = true)
    public TaleReadResponseDto getTaleForRead(Long taleId, Long currentUserId) {
        Tale tale = taleRepository.findById(taleId)
                .orElseThrow(TaleNotFoundException::new);

        boolean isOwner = tale.getUser().getUserId().equals(currentUserId);

        if (tale.getTaleState() != Boolean.TRUE && !isOwner) {
            throw new AccessDeniedException("해당 그림책에 접근할 수 없습니다.");
        }

        TaleReadPage0Dto page0 = new TaleReadPage0Dto(
                tale.getCustomCover(),
                tale.getTaleSummary()
        );

        List<TalePage> pages = talePageRepository.findAllByTale_TaleIdOrderBySceneSeqAsc(taleId);

        List<TaleReadPageDto> pageDTOs = pages.stream()
                .map(p -> new TaleReadPageDto(p.getSceneSeq(), p.getSceneArtwork(), p.getSceneText()))
                .toList();

        return new TaleReadResponseDto(
                tale.getTaleId(),
                tale.getTaleTitle(),
                tale.getUser().getNickname(),
                tale.getSubject().getSubjectName(),
                tale.getTaleCover(),
                page0,
                pageDTOs
        );
    }

    @Override
    @Transactional
    public void saveCustomCover(String email, Long taleId, MultipartFile file) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        Tale tale = taleRepository.findById(taleId).orElseThrow(TaleNotFoundException::new);

        if (!tale.getUser().getUserId().equals(user.getUserId())) {
            throw new AccessDeniedException("표지 수정 권한이 없습니다.");
        }

        if (StringUtils.hasText(tale.getCustomCover())) {
            String oldFileName = extractFileName(tale.getCustomCover());
            imageService.deleteImage(
                    ImageDeleteRequestDto.builder()
                            .fileName(oldFileName)
                            .fileType(FileType.COVER)
                            .build()
            );
        }

        try {
            ImageUploadResponse res = imageService.uploadImage(file, FileType.COVER);
            tale.updateCustomCover(res.getFileUrl());
        } catch (Exception e) {
            throw new RuntimeException("파일 저장 중 오류가 발생했습니다.", e);
        }
    }

    private String extractFileName(String url) {
        int q = url.indexOf('?');
        String clean = (q >= 0) ? url.substring(0, q) : url;
        int s = clean.lastIndexOf('/');
        return (s >= 0) ? clean.substring(s + 1) : clean;
    }

}