package com.pictale.auth.service;

import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@Slf4j
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        log.debug("[UserDetailsService] loadUserByUsername: {}", email);

        if (email == null || email.isBlank()) {
            log.warn("[UserDetailsService] email is null/blank from token");
            throw new UsernameNotFoundException("Empty email from token");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> {
                    log.warn("[UserDetailsService] user not found in DB for email={}", email);
                    return new UsernameNotFoundException("User not found: " + email);
                });

        log.debug("[UserDetailsService] found user: email={}, oauthProvider={}, passwordPresent={}",
                user.getEmail(), user.getOauthProvider(), user.getPassword() != null && !user.getPassword().isBlank());

        String roleName = !user.isRole() ? "ROLE_USER" : "ROLE_ADMIN";

        // 소셜 로그인 유저의 경우 password가 null일 수 있으므로, 빈값이면 안전한 placeholder를 넣음.
        // 이 password는 실제 인증(로그인)에는 사용되지 않으므로 임시 텍스트를 넣어도 무방.
        String password = user.getPassword();
        if (password == null || password.isBlank()) {
            // 랜덤값 또는 고정값을 넣어도 됨. "{noop}..." 포맷을 사용하면 PasswordEncoder가 없어도 문제되지 않음.
            password = "{noop}SOCIAL_USER_" + UUID.randomUUID();
        }

        // 빌더 사용: username (email)과 non-empty password 보장
        return org.springframework.security.core.userdetails.User.withUsername(user.getEmail())
                .password(password)
                .authorities(new SimpleGrantedAuthority(roleName))
                .accountExpired(false)
                .accountLocked(false)
                .credentialsExpired(false)
                .disabled(!user.isState()) // state가 false면 disabled 처리
                .build();
    }
}
