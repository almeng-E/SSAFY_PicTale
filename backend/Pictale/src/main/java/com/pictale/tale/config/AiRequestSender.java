package com.pictale.tale.config;

import com.pictale.notice.dto.request.NoticeCreateRequestDto;
import com.pictale.notice.service.NoticeService;
import com.pictale.notice.sse.SseEmitterManager;
import com.pictale.tale.repository.TaleRepository;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

@Component
public class AiRequestSender {

    private final RestTemplate restTemplate;
    private final TaleRepository taleRepository;
    private final NoticeService noticeService;
    private final SseEmitterManager emitterManager;

    @Value("${spring.ai.server.url}")
    private String aiServerUrl;

    public AiRequestSender(@Qualifier("aiRestTemplate") RestTemplate restTemplate,
                           TaleRepository taleRepository,
                           NoticeService noticeService, SseEmitterManager emitterManager) {
        this.restTemplate = restTemplate;
        this.taleRepository = taleRepository;
        this.noticeService = noticeService;
        this.emitterManager = emitterManager;
    }

    @Async("pictaleTaskExecutor")
    public void requestAiAsync(Long taleId, Long scenarioId, String userEmail) {
        Map<String, Object> body = new HashMap<>();
        body.put("tale_id", taleId);
        body.put("scenario_id", scenarioId);
        body.put("user_email", userEmail);

        final String url = aiServerUrl + "/tales/generate";
        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(url, body, Map.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                // 성공 알림
                emitterManager.sendToUser(userEmail, "notice", "📖 그림책이 완성되었어요! 어떤 이야기가 되었을까요?");
                noticeService.createNotice(
                        new NoticeCreateRequestDto("그림책을 완성했어요! 어떤 이야기가 완성 되었을까요?", userEmail)
                );
            } else {
                // 실패 처리
                handleFail(taleId, userEmail, "AI 서버 응답이 올바르지 않습니다.");
            }

        } catch (Exception e) {
            // 실패 처리
            handleFail(taleId, userEmail, "AI 서버 호출이 실패했습니다.");
        }
    }

    private void handleFail(Long taleId, String userEmail, String msg) {
        taleRepository.findById(taleId).ifPresent(t -> {
            t.setTaleState(false);
            taleRepository.save(t);
        });

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
        emitterManager.sendToUser(userEmail, "notice", "그림책을 만들지 못했어요😭 다시 그림책을 만들어 주세요.");
        try {
            noticeService.createNotice(new NoticeCreateRequestDto(now + "\n" + msg, userEmail));
        } catch (Exception ignore) {}
    }


}
