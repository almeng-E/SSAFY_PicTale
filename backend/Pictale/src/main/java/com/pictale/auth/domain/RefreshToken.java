package com.pictale.auth.domain;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.redis.core.RedisHash;

@RedisHash("refreshToken")
@RequiredArgsConstructor
@Getter
public class RefreshToken {
    @Id
    private String email;
    private String refreshToken;

    public RefreshToken(String email, String refreshToken){
        this.email = email;
        this.refreshToken = refreshToken;
    }
}
