package com.pictale.auth.exception;

public class RefreshTokenNotFoundException extends RuntimeException {
    public RefreshTokenNotFoundException(){
        super("Refreshtoken을 찾을 수 없습니다.");
    }
}