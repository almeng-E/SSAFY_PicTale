package com.pictale.user.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.data.annotation.Id;
import org.springframework.data.redis.core.RedisHash;

import java.io.Serializable;

@RedisHash(value = "EmailVerification", timeToLive = 300) // TTL 300초 = 5분
@Getter
@AllArgsConstructor
public class EmailToken implements Serializable {

    @Id
    private String email;  // Redis Key 역할

    private String token;

}