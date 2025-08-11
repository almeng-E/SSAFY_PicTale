package com.pictale.auth.service;

import com.pictale.auth.domain.RefreshToken;
import com.pictale.auth.dto.request.GoogleUserRegistRequestDto;
import com.pictale.auth.dto.response.GoogleUserInfoResponseDto;
import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.auth.jwt.JwtTokenProvider;
import com.pictale.auth.repository.RefreshTokenRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
@Slf4j
@RequiredArgsConstructor
public class GoogleOAuthServiceImpl implements GoogleOAuthService {

    @Value("${spring.security.oauth2.client.registration.google.client-id}")
    private String clientId;

    @Value("${spring.security.oauth2.client.registration.google.client-secret}")
    private String clientSecret;

    @Value("${spring.security.oauth2.client.registration.google.redirect-uri}")
    private String redirectUri;

    @Value("${spring.security.oauth2.client.provider.google.token-uri}")
    private String tokenUri;

    @Value("${spring.security.oauth2.client.provider.google.user-info-uri}")
    private String userInfoUri;

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtTokenProvider jwtTokenProvider;

    @Override
    public GoogleUserInfoResponseDto getGoogleUserInfo(String code) {
        RestTemplate restTemplate = new RestTemplate();

        // 1. Authorization code로 Access Token 요청
        HttpHeaders tokenHeaders = new HttpHeaders();
        tokenHeaders.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        MultiValueMap<String,String> tokenParams = new LinkedMultiValueMap<>();
        tokenParams.add("code", code);
        tokenParams.add("client_id", clientId);
        tokenParams.add("client_secret", clientSecret);
        tokenParams.add("redirect_uri", redirectUri);
        tokenParams.add("grant_type", "authorization_code");

        HttpEntity<MultiValueMap<String,String>> tokenRequest = new HttpEntity<>(tokenParams, tokenHeaders);
        ResponseEntity<Map> tokenResponse = restTemplate.postForEntity(tokenUri, tokenRequest, Map.class);

        String accessToken = (String) tokenResponse.getBody().get("access_token");

        // 2. Access Token으로 UserInfo 요청
        HttpHeaders userInfoHeaders = new HttpHeaders();
        userInfoHeaders.setBearerAuth(accessToken);

        HttpEntity<Void> userInfoRequest = new HttpEntity<>(userInfoHeaders);
        ResponseEntity<Map> userInfoResponse = restTemplate.exchange(userInfoUri, HttpMethod.GET, userInfoRequest, Map.class);

        Map<String,Object> body = userInfoResponse.getBody();
        String googleId = (String) body.get("sub");
        String email = (String) body.get("email");
        String name = (String) body.get("name");
        String picture = (String) body.get("picture");

        log.info("Google User Email: " + email);
        log.info("Google User Name: " + name);

        return new GoogleUserInfoResponseDto(email, googleId, name);
    }

    @Override
    public LoginResponseDto googleLogin(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        String accessToken = jwtTokenProvider.createAccessToken(user.getEmail(), user.isRole());
        String refreshToken = jwtTokenProvider.createRefreshToken();

        refreshTokenRepository.save(new RefreshToken(user.getEmail(), refreshToken));

        return new LoginResponseDto(accessToken, refreshToken);
    }

    @Override
    public LoginResponseDto googleRegist(GoogleUserRegistRequestDto googleUserRegistRequestDto) {
        User user = new User(
                googleUserRegistRequestDto.getEmail(),
                googleUserRegistRequestDto.getUserName(),
                googleUserRegistRequestDto.getOauthProvider(),
                googleUserRegistRequestDto.getGoogleId(),
                googleUserRegistRequestDto.getNickname(),
                googleUserRegistRequestDto.getBirthday()
        );
        userRepository.save(user);

        String accessToken = jwtTokenProvider.createAccessToken(user.getEmail(), false);
        String refreshToken = jwtTokenProvider.createRefreshToken();

        refreshTokenRepository.save(new RefreshToken(user.getEmail(), refreshToken));

        return new LoginResponseDto(accessToken, refreshToken);
    }
}
