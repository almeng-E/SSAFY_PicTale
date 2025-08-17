package com.pictale.tale.config;

import com.pictale.notice.dto.request.NoticeCreateRequestDto;
import com.pictale.notice.service.NoticeService;
import com.pictale.notice.sse.SseEmitterManager;
import com.pictale.tale.repository.TaleRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

@Component
public class AiRequestSender {

    private static final Logger logger = LoggerFactory.getLogger(AiRequestSender.class);

    private final RestTemplate restTemplate;
    private final TaleRepository taleRepository;
    private final NoticeService noticeService;
    private final SseEmitterManager emitterManager;

    @Value("${spring.ai.server.url}")
    private String aiServerUrl;

    public AiRequestSender(@Qualifier("aiRestTemplate") RestTemplate restTemplate,
                           TaleRepository taleRepository,
                           NoticeService noticeService,
                           SseEmitterManager emitterManager) {
        this.restTemplate = restTemplate;
        this.taleRepository = taleRepository;
        this.noticeService = noticeService;
        this.emitterManager = emitterManager;
    }

    @Async("pictaleTaskExecutor")
    public void requestAiAsync(Long taleId, Long scenarioId, String userEmail) {
        logger.info("Starting AI request for tale_id: {}, user: {}", taleId, userEmail);

        Map<String, Object> body = new HashMap<>();
        body.put("tale_id", taleId);
        body.put("scenario_id", scenarioId);
        body.put("user_email", userEmail);

        final String url = aiServerUrl + "/tales/generate";

        try {
            // 그림책 생성 시작 알림
            sendStartNotification(userEmail);

            ResponseEntity<Void> response = restTemplate.postForEntity(url, body, Void.class);

            if (response.getStatusCode().is2xxSuccessful()) {
                logger.info("AI request successful for tale_id: {}", taleId);
                handleSuccess(taleId, userEmail);
            } else {
                logger.warn("AI request failed with status: {} for tale_id: {}",
                        response.getStatusCode(), taleId);
                handleFail(taleId, userEmail, "AI 서버 응답 상태 코드: " + response.getStatusCode());
            }

        } catch (HttpClientErrorException e) {
            logger.error("Client error during AI request for tale_id: {}", taleId, e);
            handleFail(taleId, userEmail, "요청 오류: " + e.getMessage());
        } catch (HttpServerErrorException e) {
            logger.error("Server error during AI request for tale_id: {}", taleId, e);
            handleFail(taleId, userEmail, "서버 오류: " + e.getMessage());
        } catch (ResourceAccessException e) {
            logger.error("Network error during AI request for tale_id: {}", taleId, e);
            handleFail(taleId, userEmail, "네트워크 오류: AI 서버에 연결할 수 없습니다");
        } catch (Exception e) {
            logger.error("Unexpected error during AI request for tale_id: {}", taleId, e);
            handleFail(taleId, userEmail, "예상치 못한 오류: " + e.getMessage());
        }
    }

    private void sendStartNotification(String userEmail) {
        try {
            emitterManager.sendToUser(userEmail, "notice", "🎨 그림책을 만들고 있어요! 잠시만 기다려 주세요.");
            noticeService.createNotice(
                    new NoticeCreateRequestDto("그림책 제작을 시작했어요! 완성까지 조금만 기다려 주세요.", userEmail)
            );
        } catch (Exception e) {
            logger.warn("Failed to send start notification to user: {}", userEmail, e);
        }
    }

    private void handleSuccess(Long taleId, String userEmail) {
        try {
            // tale 상태 업데이트 (완료 상태로)
            taleRepository.findById(taleId).ifPresent(tale -> {
                tale.setTaleState(true); // 완성 상태로 설정
                taleRepository.save(tale);
                logger.info("Tale status updated to completed for tale_id: {}", taleId);
            });

            // 성공 알림 전송
            String successMessage = "📖 그림책이 완성되었어요! 어떤 이야기가 되었을까요?";
            emitterManager.sendToUser(userEmail, "notice", successMessage);

            noticeService.createNotice(
                    new NoticeCreateRequestDto("그림책을 완성했어요! 어떤 이야기가 완성 되었을까요?", userEmail)
            );

            logger.info("Success notification sent to user: {} for tale_id: {}", userEmail, taleId);

        } catch (Exception e) {
            logger.error("Failed to handle success for tale_id: {}", taleId, e);
        }
    }

    private void handleFail(Long taleId, String userEmail, String errorMessage) {
        try {
            // tale 상태를 실패로 업데이트
            taleRepository.findById(taleId).ifPresent(tale -> {
                tale.setTaleState(false);
                taleRepository.save(tale);
                logger.info("Tale status updated to failed for tale_id: {}", taleId);
            });

            String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
            String failMessage = "그림책을 만들지 못했어요😭 다시 그림책을 만들어 주세요.";

            emitterManager.sendToUser(userEmail, "notice", failMessage);

            try {
                noticeService.createNotice(
                        new NoticeCreateRequestDto(now + "\n" + failMessage, userEmail)
                );
            } catch (Exception e) {
                logger.warn("Failed to create notice for failure", e);
            }

            logger.info("Failure notification sent to user: {} for tale_id: {}", userEmail, taleId);

        } catch (Exception e) {
            logger.error("Failed to handle failure for tale_id: {}", taleId, e);
        }
    }
}