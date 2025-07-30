package com.pictale.auth.controller;

import com.pictale.auth.dto.request.LoginRequestDto;
import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.auth.jwt.JwtTokenProvider;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;
    private final UserRepository userRepository;

    public AuthController(AuthenticationManager authenticationManager,
                          JwtTokenProvider jwtTokenProvider,
                          UserRepository userRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtTokenProvider = jwtTokenProvider;
        this.userRepository = userRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDto loginRequestDto){
        log.info("email: {}", loginRequestDto.getEmail());
        log.info("password: {}", loginRequestDto.getPassword());
        Authentication authentication = authenticationManager.authenticate((
                new UsernamePasswordAuthenticationToken(loginRequestDto.getEmail(),loginRequestDto.getPassword())
                ));

        User user = userRepository.findByEmail(loginRequestDto.getEmail())
                .orElseThrow(()->new UsernameNotFoundException("해당 이메일의 유저를 찾을 수 없습니다."));

        String token = jwtTokenProvider.createToken(user.getEmail(),user.isRole());

        return ResponseEntity.ok(new LoginResponseDto(token));
    }
}
