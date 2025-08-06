package com.pictale.auth.exception;

public class AuthException extends RuntimeException {
    public AuthException(){
        super("오류가발생했습니다.");
    }
}