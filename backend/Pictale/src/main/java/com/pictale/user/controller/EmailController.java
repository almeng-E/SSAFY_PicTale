package com.pictale.user.controller;

import com.pictale.user.dto.request.EmailRequestDto;
import com.pictale.user.dto.request.EmailVerificationRequestDto;
import com.pictale.user.dto.request.UpdatePasswordRequestDto;
import com.pictale.user.service.EmailService;
import com.pictale.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.validation.Valid;
import java.util.UUID;

@RestController
@RequestMapping("/validate-email")
@RequiredArgsConstructor
@Tag(name = "Email API", description = "이메일 인증 관련 API")
public class EmailController {
    private final EmailService emailService;
    private final UserService userService;

    @PostMapping
    @Operation(
            summary = "이메일 인증번호 요청",
            description = "사용자 이메일로 인증번호를 발송합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "인증번호 전송 성공")
            }
    )
    public ResponseEntity<String> requestEmailVerification(
            @RequestBody @Valid EmailRequestDto emailRequestDto
            ){
        String email = emailRequestDto.getEmail();
        emailService.sendVerificationEmail(email);
        return ResponseEntity.ok("인증번호 전송이 완료 되었습니다.");
    }

    @PostMapping("/verify")
    @Operation(
            summary = "이메일 인증번호 검증",
            description = "사용자가 입력한 인증번호를 검증합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "인증 성공")
            }
    )
    public ResponseEntity<String> verifyEmail(
            @RequestBody @Valid EmailVerificationRequestDto emailVerificationRequestDto
            ){
        emailService.verifyEmailToken(emailVerificationRequestDto);
        return ResponseEntity.ok("이메일 인증이 완료되었습니다");
    }

    @PostMapping("/password")
    @Operation(
            summary = "비밀번호 재설정 이메일 인증번호 요청",
            description = "사용자 이메일로 인증번호를 발송합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "인증번호 전송 성공")
            }
    )
    public ResponseEntity<String> requestResetPasswordVerification(
            @RequestBody @Valid EmailRequestDto emailRequestDto
    ){
        String email = emailRequestDto.getEmail();
        emailService.sendVerificationResetPassword(email);
        return ResponseEntity.ok("인증번호 전송이 완료 되었습니다.");
    }

    @PostMapping("/verify-password")
    @Operation(
            summary = "이메일 인증번호 검증 및 비밀 번호 재설정",
            description = "이메일 인증이 완료되면 랜덤한 비밀번호를 설정한뒤 메일로 전송합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "인증 성공")
            }
    )
    public ResponseEntity<String> resetPassword(
            @RequestBody @Valid EmailVerificationRequestDto emailVerificationRequestDto
    ){
        emailService.verifyEmailToken(emailVerificationRequestDto);
        String resetPassword = UUID.randomUUID().toString().substring(0,8);
        userService.updatePassword(emailVerificationRequestDto.getEmail(), new UpdatePasswordRequestDto(resetPassword));
        emailService.verifyResetPassword(emailVerificationRequestDto.getEmail(), resetPassword);

        return ResponseEntity.ok("비밀번호가 재설정 되었습니다.");
    }
}
