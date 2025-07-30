package com.pictale.auth.controller;

import com.pictale.auth.domain.RefreshToken;
import com.pictale.auth.dto.request.LoginRequestDto;
import com.pictale.auth.dto.request.TokenReissueRequestDto;
import com.pictale.auth.dto.response.JwtTokenResponseDto;
import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.auth.exception.InvalidRefreshTokenException;
import com.pictale.auth.jwt.JwtTokenProvider;
import com.pictale.auth.repository.RefreshTokenRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.sql.Ref;

@Slf4j
@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;
    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;


    public AuthController(AuthenticationManager authenticationManager,
                          JwtTokenProvider jwtTokenProvider,
                          UserRepository userRepository,
                          RefreshTokenRepository refreshTokenRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtTokenProvider = jwtTokenProvider;
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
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

        String acessToken = jwtTokenProvider.createToken(user.getEmail(),user.isRole());
        String refreshToken = jwtTokenProvider.createRefreshToken();

        refreshTokenRepository.save(new RefreshToken(user.getEmail(),refreshToken));

        return ResponseEntity.ok(new LoginResponseDto(acessToken,refreshToken));
    }

    @PostMapping("/reissue")
    public ResponseEntity<?> reissue(@RequestBody TokenReissueRequestDto request){
        String accessToken = request.getAccessToken();
        String refreshToken = request.getRefreshToken();

        if(!jwtTokenProvider.validateToken(refreshToken)){
            throw new InvalidRefreshTokenException("Refresh token invalid");
        }

        String email = jwtTokenProvider.getUserEmail(accessToken);
        boolean role = jwtTokenProvider.getRole(accessToken);
        RefreshToken savedToken = refreshTokenRepository.findByEmail(email)
                                        .orElseThrow(() -> new RuntimeException("Refresh token not found"));
        if(!savedToken.getRefreshToken().equals(refreshToken)){
            throw new InvalidRefreshTokenException("Refresh token mismatch");
        }

        String newAccessToken = jwtTokenProvider.createToken(email,role);

        return ResponseEntity.ok(new JwtTokenResponseDto(newAccessToken,refreshToken));
    }
}
