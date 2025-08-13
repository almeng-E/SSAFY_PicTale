package com.pictale.tale.config;

import com.pictale.notice.dto.request.NoticeCreateRequestDto;
import com.pictale.notice.service.NoticeService;
import com.pictale.tale.repository.TaleRepository;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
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

    @Value("${spring.ai.server.url}")
    private String aiServerUrl;

    public AiRequestSender(@Qualifier("aiRestTemplate") RestTemplate restTemplate,
                           TaleRepository taleRepository,
                           NoticeService noticeService) {
        this.restTemplate = restTemplate;
        this.taleRepository = taleRepository;
        this.noticeService = noticeService;
    }

    @Async("pictaleTaskExecutor")
    public void requestAiAsync(Long taleId, Long scenarioId, String userEmail) {
        Map<String, Object> body = new HashMap<>();
        body.put("tale_id", taleId);
        body.put("scenario_id", scenarioId);
        body.put("user_email", userEmail);

        final String url = aiServerUrl + "/tales/generate";
        try {
            restTemplate.postForEntity(url, body, Void.class);
        } catch (Exception e) {
            taleRepository.findById(taleId).ifPresent(t -> {
                t.setTaleState(false);
                taleRepository.save(t);
            });

            String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
            String msg = now + "\nAI 서버 호출이 실패했습니다.";
            try {
                noticeService.createNotice(new NoticeCreateRequestDto(msg, userEmail));
            } catch (Exception ignore) {}
        }
    }

}
