package com.pictale.user.controller;

import com.pictale.user.dto.request.EmailRequestDto;
import com.pictale.user.dto.request.EmailVerificationRequestDto;
import com.pictale.user.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.validation.Valid;

@RestController
@RequestMapping("/validate-email")
@RequiredArgsConstructor
public class EmailController {
    private final EmailService emailService;

    @PostMapping
    public ResponseEntity<String> requestEmailVerification(
            @RequestBody @Valid EmailRequestDto emailRequestDto
            ){
        String email = emailRequestDto.getEmail();
        emailService.sendVerificationEmail(email);
        return ResponseEntity.ok("인증번호 전송이 완료 되었습니다.");
    }

    @PostMapping("/verify")
    public ResponseEntity<String> verifyEmail(
            @RequestBody @Valid EmailVerificationRequestDto emailVerificationRequestDto
            ){
        emailService.verifyEmailToken(emailVerificationRequestDto);
        return ResponseEntity.ok("이메일 인증이 완료되었습니다");
    }
}
