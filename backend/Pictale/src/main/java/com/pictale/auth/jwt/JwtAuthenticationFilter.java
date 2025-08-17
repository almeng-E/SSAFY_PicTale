package com.pictale.auth.jwt;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

public class JwtAuthenticationFilter extends OncePerRequestFilter {
    private final JwtTokenProvider jwtTokenProvider;
    private final UserDetailsService userDetailsService;

    public JwtAuthenticationFilter(JwtTokenProvider jwtTokenProvider, UserDetailsService userDetailsService) {
        this.jwtTokenProvider = jwtTokenProvider;
        this.userDetailsService = userDetailsService;
    }
    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain
    ) throws ServletException, IOException {
        String uri = request.getRequestURI();
        if (uri.endsWith("/login") || uri.equals("/api/v1/kakao/regist") || uri.equals("/api/v1/google/regist") ||
                uri.equals("/api/v1/auth/login") ||
                uri.equals("/api/v1/oauth/kakao/login") ||
                uri.equals("/api/v1/oauth/google/login") ||
                uri.equals("/api/v1/users") ||               // 회원가입
                uri.equals("/api/v1/validate-email") ||      // 이메일 검증
                uri.equals("/api/v1/validate-email/verify") ||// 이메일 토큰 검증
                uri.equals("/api/v1/users/check-nickname")    // 닉네임 중복 체크
        ) {
            filterChain.doFilter(request, response);
            return;
        }

        String token = resolveToken(request);

        if(token != null && jwtTokenProvider.validateToken(token)){
            String email = jwtTokenProvider.getUserEmail(token);
            UserDetails userDetails = userDetailsService.loadUserByUsername(email);

            UsernamePasswordAuthenticationToken auth =
                    new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

            SecurityContextHolder.getContext().setAuthentication(auth);
        }
        filterChain.doFilter(request,response);
    }
    private String resolveToken(HttpServletRequest request) {
        String bearer = request.getHeader("Authorization");
        if (bearer != null && bearer.startsWith("Bearer ")) {
            return bearer.substring(7);
        }
        return null;
    }
}
