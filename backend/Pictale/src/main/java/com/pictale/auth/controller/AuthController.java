package com.pictale.auth.controller;

import com.pictale.auth.dto.request.LoginRequestDto;
import com.pictale.auth.dto.request.TokenReissueRequestDto;
import com.pictale.auth.dto.response.JwtTokenResponseDto;
import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.auth.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;


    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDto loginRequestDto){
        LoginResponseDto loginResponseDto = authService.login(loginRequestDto);

        return ResponseEntity.ok(loginResponseDto);
    }

    @PostMapping("/reissue")
    public ResponseEntity<?> reissue(@RequestBody TokenReissueRequestDto tokenReissueRequestDto){
        JwtTokenResponseDto jwtTokenResponseDto = authService.reissue(tokenReissueRequestDto);

        return ResponseEntity.ok(jwtTokenResponseDto);
    }
}
