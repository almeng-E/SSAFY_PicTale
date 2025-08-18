package com.pictale.auth.service;

import com.pictale.auth.domain.RefreshToken;
import com.pictale.auth.dto.request.KakaoUserRegistReqeustDto;
import com.pictale.auth.dto.response.KakaoUserInfoResponseDto;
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
public class KakaoOAuthServiceImpl implements KakaoOAuthService {
    @Value("${spring.security.oauth2.client.registration.kakao.client-id}")
    private String clientId;

    @Value("${spring.security.oauth2.client.registration.kakao.redirect-uri}")
    private String redirectUri;

    @Value("${spring.security.oauth2.client.provider.kakao.token-uri}")
    private String tokenUri;

    @Value("${spring.security.oauth2.client.provider.kakao.user-info-uri}")
    private String userInfoUri;

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtTokenProvider jwtTokenProvider;
    @Override
    public KakaoUserInfoResponseDto getKakaoUserInfo(String code) {
        RestTemplate restTemplate = new RestTemplate();

        // 1. 인가 코드로 Access Token 요청
        HttpHeaders tokenHeaders = new HttpHeaders();
        tokenHeaders.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        MultiValueMap<String,String> tokenParams = new LinkedMultiValueMap<>();
        tokenParams.add("grant_type", "authorization_code");
        tokenParams.add("client_id", clientId);
        tokenParams.add("redirect_uri", redirectUri); // 프론트 콜백 주소와 동일해야 함
        tokenParams.add("code", code);

        HttpEntity<MultiValueMap<String, String>> tokenRequest = new HttpEntity<>(tokenParams, tokenHeaders);

        ResponseEntity<Map> tokenResponse = restTemplate.postForEntity(
                tokenUri, tokenRequest, Map.class);
        String accessToken = (String) tokenResponse.getBody().get("access_token");

        // 2. Access Token으로 사용자 정보 요청
        HttpHeaders userInfoHeaders = new HttpHeaders();
        userInfoHeaders.set("Authorization", "Bearer " + accessToken);

        HttpEntity<Void> userInfoRequest = new HttpEntity<>(userInfoHeaders);

        ResponseEntity<Map> userInfoResponse = restTemplate.exchange(
                userInfoUri, HttpMethod.GET, userInfoRequest, Map.class);

        Map<String, Object> kakaoAccount = (Map<String, Object>) userInfoResponse.getBody().get("kakao_account");
        String email = (String) kakaoAccount.get("email");
        email = email.trim().toLowerCase();

        Long kakaoId = Long.valueOf(userInfoResponse.getBody().get("id").toString());
        Map<String, Object> profile = (Map<String, Object>) kakaoAccount.get("profile");
        String kakaoNickname = (String) profile.get("nickname");

        log.info(email);
        log.info(kakaoId.toString());
        log.info(kakaoNickname);

        // 3. 회원가입 or 로그인
        return new KakaoUserInfoResponseDto(
                email,
                kakaoId.toString(),
                kakaoNickname
        );
    }

    @Override
    public LoginResponseDto kakaoLogin(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        String accessToken = jwtTokenProvider.createAccessToken(user.getEmail(),user.isRole());
        String refreshToken = jwtTokenProvider.createRefreshToken();

        refreshTokenRepository.save(new RefreshToken(user.getEmail(),refreshToken));


        return new LoginResponseDto(accessToken,refreshToken);
    }

    @Override
    public LoginResponseDto kakaoRegist(KakaoUserRegistReqeustDto kakaoUserRegistReqeustDto) {
        User user = new User(
                kakaoUserRegistReqeustDto.getEmail().trim().toLowerCase(),
                kakaoUserRegistReqeustDto.getUserName(),
                kakaoUserRegistReqeustDto.getOauthProvider(),
                kakaoUserRegistReqeustDto.getKakaoId(),
                kakaoUserRegistReqeustDto.getNickname(),
                kakaoUserRegistReqeustDto.getBirthday()
                );
        userRepository.save(user);
        userRepository.flush();
        String accessToken = jwtTokenProvider.createAccessToken(user.getEmail(),user.isRole());
        String refreshToken = jwtTokenProvider.createRefreshToken();

        refreshTokenRepository.save(new RefreshToken(user.getEmail(),refreshToken));


        return new LoginResponseDto(accessToken,refreshToken);
    }


}
