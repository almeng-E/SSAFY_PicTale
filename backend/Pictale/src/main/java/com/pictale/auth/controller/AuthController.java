package com.pictale.auth.controller;

import com.pictale.auth.dto.request.LoginRequestDto;
import com.pictale.auth.dto.request.TokenReissueRequestDto;
import com.pictale.auth.dto.response.JwtTokenResponseDto;
import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.auth.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Tag(name = "Auth API", description = "로그인 및 토큰 관련 API")
public class AuthController {
    private final AuthService authService;

    @PostMapping("/login")
    @Operation(summary = "로컬 로그인", description = "아이디와 비밀번호를 이용하여 로컬 로그인합니다.")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = LoginResponseDto.class)))
    public ResponseEntity<LoginResponseDto> login(@RequestBody LoginRequestDto loginRequestDto){
        LoginResponseDto loginResponseDto = authService.login(loginRequestDto);

        return ResponseEntity.ok(loginResponseDto);
    }

    @PostMapping("/reissue")
    @Operation(summary = "토큰 재발급", description = "토큰을 재발급합니다.")
    @ApiResponse(responseCode = "200", content = @Content(schema = @Schema(implementation = TokenReissueRequestDto.class)))
    public ResponseEntity<JwtTokenResponseDto> reissue(@RequestBody TokenReissueRequestDto tokenReissueRequestDto){
        JwtTokenResponseDto jwtTokenResponseDto = authService.reissue(tokenReissueRequestDto);

        return ResponseEntity.ok(jwtTokenResponseDto);
    }
}
