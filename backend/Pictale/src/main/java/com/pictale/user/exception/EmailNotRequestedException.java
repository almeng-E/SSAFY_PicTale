package com.pictale.user.exception;

public class EmailNotRequestedException extends RuntimeException {
    public EmailNotRequestedException() {
        super("해당 이메일에 대해 인증 요청이 없습니다. 인증 요청을 먼저 해주세요.");
    }
}