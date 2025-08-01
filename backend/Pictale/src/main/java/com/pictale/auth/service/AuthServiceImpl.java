package com.pictale.auth.service;

import com.pictale.auth.domain.RefreshToken;
import com.pictale.auth.dto.request.LoginRequestDto;
import com.pictale.auth.dto.request.TokenReissueRequestDto;
import com.pictale.auth.dto.response.JwtTokenResponseDto;
import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.auth.exception.RefreshTokenInvalidException;
import com.pictale.auth.exception.RefreshTokenNotFoundException;
import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.auth.exception.UserPasswordInvalidException;
import com.pictale.auth.jwt.JwtTokenProvider;
import com.pictale.auth.repository.RefreshTokenRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService{
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final RefreshTokenRepository refreshTokenRepository;
    @Override
    public LoginResponseDto login(LoginRequestDto loginRequestDto) {
        String email = loginRequestDto.getEmail();
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        if(!passwordEncoder.matches(loginRequestDto.getPassword(),user.getPassword())){
            throw new UserPasswordInvalidException();
        }

        String accessToken = jwtTokenProvider.createAccessToken(user.getEmail(),user.isRole());
        String refreshToken = jwtTokenProvider.createRefreshToken();

        refreshTokenRepository.save(new RefreshToken(user.getEmail(),refreshToken));

        return new LoginResponseDto(accessToken,refreshToken);
    }

    @Override
    public JwtTokenResponseDto reissue(TokenReissueRequestDto tokenReissueRequestDto) {
        String accessToken = tokenReissueRequestDto.getAccessToken();
        String refreshToken = tokenReissueRequestDto.getRefreshToken();

        if(!jwtTokenProvider.validateToken(refreshToken)){
            throw new RefreshTokenInvalidException();
        }

        String email = jwtTokenProvider.getUserEmail(accessToken);
        boolean role = jwtTokenProvider.getRole(accessToken);
        RefreshToken savedToken = refreshTokenRepository.findByEmail(email)
                .orElseThrow(RefreshTokenNotFoundException::new);
        if(!savedToken.getRefreshToken().equals(refreshToken)){
            throw new RefreshTokenInvalidException();
        }

        String newAccessToken = jwtTokenProvider.createAccessToken(email,role);
        return new JwtTokenResponseDto(newAccessToken,refreshToken);
    }
}
