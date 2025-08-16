package com.pictale.notice.sse;

import org.springframework.stereotype.Component;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class SseEmitterManager {

    private final Map<String, SseEmitter> emitters = new ConcurrentHashMap<>();

    public void removeEmitter(String email) {
        emitters.remove(email);
    }

    public SseEmitter addEmitter(String email, SseEmitter emitter) {
        System.out.println("✅ SSE 등록: " + email);
        emitters.put(email, emitter);
        return emitter;
    }

    public void sendToUser(String email, String eventName, Object data) {
        System.out.println("📨 알림 전송 시도: " + email);
        SseEmitter emitter = emitters.get(email);
        if (emitter == null) {
            System.out.println("⚠️ 해당 이메일의 SSE 연결 없음: " + email);
            return;
        }
        try {
            emitter.send(SseEmitter.event().name(eventName).data(data));
            System.out.println("✅ 전송 완료: " + email);
        } catch (IOException e) {
            System.out.println("❌ 전송 실패, emitter 제거: " + email);
            emitters.remove(email);
        }
    }
}
