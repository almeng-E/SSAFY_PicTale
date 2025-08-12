package com.pictale.user.exception;

public class InvalidEmailVerificationTokenException extends RuntimeException{
    public InvalidEmailVerificationTokenException(){
        super("이메일 인증 코드가 올바르지 않습니다.");
    }
}
