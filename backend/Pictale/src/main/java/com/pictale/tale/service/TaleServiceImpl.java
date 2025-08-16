package com.pictale.tale.service;

import com.pictale.common.image.model.FileType;
import com.pictale.common.image.model.ImageDeleteRequestDto;
import com.pictale.common.image.model.ImageUploadResponse;
import com.pictale.common.image.service.ImageService;
import com.pictale.element.dto.request.ElementCreateRequestDto;
import com.pictale.element.service.ElementService;
import com.pictale.notice.dto.request.NoticeCreateRequestDto;
import com.pictale.notice.service.NoticeService;
import com.pictale.notice.sse.SseEmitterManager;
import com.pictale.scenario.domain.Scenario;
import com.pictale.scenario.dto.request.ScenarioCreateRequestDto;
import com.pictale.scenario.exception.ScenarioNotFoundException;
import com.pictale.scenario.repository.ScenarioRepository;
import com.pictale.scenario.service.ScenarioService;
import com.pictale.scene.dto.request.SceneCreateRequestDto;
import com.pictale.scene.service.SceneService;
import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.service.SentenceService;
import com.pictale.tale.config.AiRequestSender;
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
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.util.StringUtils;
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
    private final AiRequestSender aiRequestSender;

    private final ScenarioService scenarioService;
    private final SceneService sceneService;
    private final SentenceService sentenceService;
    private final ElementService elementService;
    private final SseEmitterManager emitterManager;

    @Value("${image.base-url}")
    private String imageBaseUrl;

    @Override
    @Transactional
    public Long importTaleContents(String email, Map<String, Object> payload) {
        Long userId = userRepository.findByEmail(email)
                .orElseThrow(UserNotFoundException::new)
                .getUserId();

        Map<String, Object> book = getMap(payload, "book");
        if (book == null) {
            throw new IllegalArgumentException("payload.book이 없습니다.");
        }

        Map<String, Object> subject = getMap(book, "subject");
        Long subjectId = getLong(subject, "subject_id");
        if (subjectId == null) {
            throw new IllegalArgumentException("book.subject.subject_id가 필요합니다.");
        }

        // 1) Save Scenario
        ScenarioCreateRequestDto scReq = new ScenarioCreateRequestDto(subjectId);
        Long scenarioId = scenarioService.createScenario(scReq, userId);

        // 2) Save Scene
        List<Map<String, Object>> pages = getList(book, "pages");
        if (pages == null || pages.isEmpty()) throw new IllegalArgumentException("book.pages가 비어있습니다.");

        for (int pIdx = 0; pIdx < pages.size(); pIdx++) {
            Map<String, Object> p = pages.get(pIdx);

            Map<String, Object> background = getMap(p, "background");
            Long placeId = getLong(background, "id");
            if (placeId == null) {
                throw new IllegalArgumentException("[place_id] page.background.id가 필요합니다. pageIndex=" + pIdx);
            }

            Map<String, Object> timeline = getMap(p, "timeline");
            Long timezoneId = getLong(timeline, "id");
            if (timezoneId == null) {
                throw new IllegalArgumentException("[timezone_id] page.timeline.id가 필요합니다. pageIndex=" + pIdx);
            }

            Long sceneSeq = getLong(p, "pageNumber");
            if (sceneSeq == null) {
                throw new IllegalArgumentException("[sceneSeq] page.pageNumber가 필요합니다. pageIndex=" + pIdx);
            }

            SceneCreateRequestDto sceneReq = new SceneCreateRequestDto(
                    scenarioId,
                    placeId,
                    timezoneId,
                    sceneSeq
            );
            Long sceneId = sceneService.createScene(sceneReq);

            // 3) Save Sentence
            List<Map<String, Object>> sentences = getList(p, "sentences");
            if (sentences == null || sentences.isEmpty()) continue;

            for (int sIdx = 0; sIdx < sentences.size(); sIdx++) {
                Map<String, Object> s = sentences.get(sIdx);
                SentenceCreateRequestDto senReq = new SentenceCreateRequestDto(sceneId);
                Long sentenceId = sentenceService.createSentence(senReq);

                // 4) Save Element
                List<Map<String, Object>> words = getList(s, "words");
                if (words == null || words.isEmpty()) continue;

                for (int wIdx = 0; wIdx < words.size(); wIdx++) {
                    Map<String, Object> w = words.get(wIdx);
                    Map<String, Object> sel = getMap(w, "selectedElement");

                    if (sel == null) continue;

                    Long wordId = getLong(sel, "wordId");
                    if (wordId == null) {
                        throw new IllegalArgumentException("word.selectedElement.wordId가 필요합니다. page=" + (pIdx+1) + ", sentence=" + (sIdx+1) + ", wordIndex=" + wIdx);
                    }

                    Long wordImgId = getLong(sel, "wordImgId");

                    ElementCreateRequestDto elReq = new ElementCreateRequestDto(
                            sentenceId,
                            wordId,
                            wordImgId
                    );
                    elementService.createElement(email, elReq);
                }
            }
        }

        return scenarioId;
    }

    // ---------------------- importTaleContents 유틸 시작----------------------
    @SuppressWarnings("unchecked")
    private Map<String, Object> getMap(Map<String, Object> src, String key) {
        if (src == null) return null;
        Object v = src.get(key);
        return (v instanceof Map) ? (Map<String, Object>) v : null;
    }

    @SuppressWarnings("unchecked")
    private List<Map<String, Object>> getList(Map<String, Object> src, String key) {
        if (src == null) return null;
        Object v = src.get(key);
        return (v instanceof List) ? (List<Map<String, Object>>) v : null;
    }

    private Long getLong(Map<String, Object> src, String key) {
        if (src == null) return null;
        Object v = src.get(key);
        if (v == null) return null;
        if (v instanceof Number) return ((Number) v).longValue();
        if (v instanceof String && !((String) v).isBlank()) {
            try { return Long.parseLong((String) v); } catch (NumberFormatException ignore) {}
        }
        return null;
    }
    // ---------------------- importTaleContents 유틸 종료----------------------

    @Override
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public Long createTale(String email, TaleCreateRequestDto requestDto) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        Scenario scenario = scenarioRepository.findById(requestDto.getScenarioId())
                .orElseThrow(ScenarioNotFoundException::new);

        String defaultTitle = "그림책 생성 중";
        String defaultReactionImg = imageBaseUrl + "data/uploads/reaction/reaction_table.png";

        Tale tale = new Tale(scenario, defaultTitle, scenario.getSubject(), user, defaultReactionImg);
        Tale saved = taleRepository.save(tale);
        Long taleId = saved.getTaleId();

        // 커밋 후에만 외부 AI 생성 호출
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override public void afterCommit() {
                aiRequestSender.requestAiAsync(taleId, scenario.getScenarioId(), email);
            }
        });

        return taleId;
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
        return taleRepository.findTaleDetailById(taleId).orElseThrow(TaleNotFoundException::new);
    }

    @Override
    public void updateTale(TaleUpdateRequestDto requestDto, String email) {
        Tale tale = taleRepository.findById(requestDto.getTaleId()).orElseThrow(TaleNotFoundException::new);
        User loginUser = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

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
        Tale tale = taleRepository.findById(taleId).orElseThrow(TaleNotFoundException::new);
        User loginUser = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        boolean isAdmin = "1".equals(role);
        boolean isOwner = tale.getUser().getUserId().equals(loginUser.getUserId());

        if (isAdmin && !isOwner) {
            String noticeText = "관리자가 그림책 '" + tale.getTaleTitle() + "'을 삭제했습니다.";
            String targetEmail = tale.getUser().getEmail();
            emitterManager.sendToUser(tale.getUser().getEmail(), "notice", "😭 보기 불편한 그림책이 지워졌어요. 다음엔 더 멋진 그림책을 만들 수 있을거에요!");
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

    @Override
    @Transactional(readOnly = true)
    public Page<TaleListResponseDto> getMyTales(String email, String sort, Long subjectId, Pageable pageable) {
        userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        if (sort.equalsIgnoreCase("popular"))
            return taleRepository.findMyTalesPopular(email, subjectId, pageable);
        else
            return taleRepository.findMyTalesLatest(email, subjectId, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TaleListResponseDto> getUserTalesByEmail(String email, String sort, Long subjectId, Pageable pageable) {
        userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        if (sort.equalsIgnoreCase("popular"))
            return taleRepository.findPublicTalesByEmailPopular(email, subjectId, pageable);
        else
            return taleRepository.findPublicTalesByEmailLatest(email, subjectId, pageable);
    }

    @Override
    public Page<TaleListResponseDto> getUserTalesByNickname(String nickname, String sort, Long subjectId, Pageable pageable) {
        User user = userRepository.findByNickname(nickname).orElseThrow(UserNotFoundException::new);
        if (sort.equalsIgnoreCase("popular"))
            return taleRepository.findPublicTalesByEmailPopular(user.getEmail(), subjectId, pageable);
        else
            return taleRepository.findPublicTalesByEmailLatest(user.getEmail(), subjectId, pageable);
    }

}