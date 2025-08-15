package com.pictale.notice.controller;

import com.pictale.notice.sse.SseEmitterManager;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/sse")
@RequiredArgsConstructor
public class SseController {

    private final SseEmitterManager emitterManager;

    @GetMapping("/subscribe/{email}")
    public SseEmitter subscribe(@PathVariable String email) {
        String decodedEmail = URLDecoder.decode(email, StandardCharsets.UTF_8);
        SseEmitter emitter = new SseEmitter(Long.MAX_VALUE);

        emitter.onCompletion(() -> emitterManager.removeEmitter(decodedEmail));
        emitter.onTimeout(() -> emitterManager.removeEmitter(decodedEmail));

        emitterManager.addEmitter(decodedEmail, emitter);

        try {
            emitter.send(SseEmitter.event().name("connect").data("connected to " + decodedEmail));
        } catch (IOException e) {
            emitterManager.removeEmitter(decodedEmail);
        }

        return emitter;
    }

}
