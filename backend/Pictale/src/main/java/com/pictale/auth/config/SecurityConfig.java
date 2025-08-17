package com.pictale.auth.config;

import com.pictale.auth.jwt.JwtAuthenticationFilter;
import com.pictale.auth.jwt.JwtTokenProvider;
import com.pictale.auth.service.CustomUserDetailsService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Collections;
import java.util.List;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtTokenProvider jwtTokenProvider;
    private final CustomUserDetailsService customUserDetailsService;
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        String[] USER_ADMIN = {"USER", "ADMIN"};

        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                        // --- public endpoints ---
                        .requestMatchers(HttpMethod.GET,
                                "/tales/**",            // tales 전체 조회 공개
                                "/reactions/**",
                                "/places",
                                "/timezones",
                                "/notices",
                                "/notices/**",
                                "/words/subject/*",
                                "/docs/**",
                                "/v3/api-docs/**",
                                "/swagger-ui/**",
                                "/sse/**"
                        ).permitAll()

                        .requestMatchers(HttpMethod.POST,
                                "/users",               // 회원가입
                                "/auth/login",
                                "/oauth/kakao/**",
                                "/oauth/google/**",
                                "/validate-email/**",
                                "/users/check-nickname"
                        ).permitAll()

                        // --- USER or ADMIN 권한이 필요한 생성(POST) 리소스 ---
                        .requestMatchers(HttpMethod.POST,
                                "/tales/**",
                                "/scenarios/**",
                                "/scenes/**",
                                "/sentences/**",
                                "/elements/**",
                                "/reactions",       // POST /reactions (create)
                                "/reports/**",
                                "/words/**",
                                "/follows/**",
                                "/bookmarks/**",
                                "/image/**"
                        ).hasAnyRole(USER_ADMIN)

                        // --- USER or ADMIN 권한이 필요한 수정(PUT) 리소스 ---
                        .requestMatchers(HttpMethod.PUT,
                                "/tales/**",
                                "/scenarios/**",
                                "/scenes/**",
                                "/sentences/**",
                                "/elements/**",
                                "/words/**",
                                "/users/**",                // includes /users (list) and profile updates
                                "/users/profile-image",
                                "/users/password-update"
                        ).hasAnyRole(USER_ADMIN)

                        // --- USER or ADMIN 권한이 필요한 삭제(DELETE) 리소스 ---
                        .requestMatchers(HttpMethod.DELETE,
                                "/tales/**",
                                "/scenarios/**",
                                "/scenes/**",
                                "/sentences/**",
                                "/elements/**",
                                "/words/**",
                                "/stickers/**",
                                "/follows/**",
                                "/bookmarks/**",
                                "/notices"
                        ).hasAnyRole(USER_ADMIN)

                        // --- 일부 조회는 인증 필요  ---
                        .requestMatchers(HttpMethod.GET,
                                "/scenarios/**",
                                "/scenes/**",
                                "/sentences/**",
                                "/elements/**",
                                "/reports/**",
                                "/words/*"           // 단건 조회에 대해 인증 필요
                        ).hasAnyRole(USER_ADMIN)

                        // users 관련: list(GET /users) 는 인증 필요, 단일 사용자 조회(GET /users/{id})는 공개
                        .requestMatchers(HttpMethod.GET, "/users").hasAnyRole(USER_ADMIN)
                        .requestMatchers(HttpMethod.GET, "/users/*").permitAll()
                        .requestMatchers(HttpMethod.GET, "/users/nickname/*").permitAll()

                        // notices: 작성은 ADMIN만
                        .requestMatchers(HttpMethod.POST, "/notices/**").hasRole("ADMIN")

                        .requestMatchers(HttpMethod.GET, "/sse/**").permitAll()

                        // 기본: 그 외 요청은 인증 필요
                        .anyRequest().authenticated()

                )
                .addFilterBefore(new JwtAuthenticationFilter(jwtTokenProvider, customUserDetailsService),
                        UsernamePasswordAuthenticationFilter.class);


        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource(){
        CorsConfiguration config = new CorsConfiguration();
        CorsConfiguration config = new CorsConfiguration();
        config.addAllowedOriginPattern("https://i13b210.p.ssafy.io");
        config.addAllowedOriginPattern("http://localhost:3000");
        config.addAllowedOriginPattern("http://localhost:5173");
        config.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE","OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);
        config.setExposedHeaders(List.of("Authorization"));
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**",config);
        return source;
    }

}
