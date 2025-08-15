package com.pictale.notice.controller;

import com.pictale.auth.jwt.JwtTokenProvider;
import com.pictale.notice.sse.SseEmitterManager;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;

@RestController
@RequestMapping("/sse")
@RequiredArgsConstructor
public class SseController {

    private final JwtTokenProvider jwtTokenProvider;
    private final SseEmitterManager emitterManager;

    @GetMapping("/subscribe")
    public SseEmitter subscribe(@RequestHeader("Authorization") String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "토큰이 없습니다.");
        }
        String token = authHeader.substring(7);
        String email = jwtTokenProvider.getUserEmail(token);

        SseEmitter emitter = new SseEmitter(Long.MAX_VALUE);
        emitterManager.addEmitter(email, emitter);

        emitter.onCompletion(() -> emitterManager.removeEmitter(email));
        emitter.onTimeout(() -> emitterManager.removeEmitter(email));

        try {
            emitter.send(SseEmitter.event()
                    .name("connect")
                    .data("connected to " + email));
        } catch (IOException e) {
            emitterManager.removeEmitter(email);
        }

        return emitter;
    }
}


