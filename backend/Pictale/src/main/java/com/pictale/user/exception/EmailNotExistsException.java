package com.pictale.user.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.CONFLICT)
public class EmailNotExistsException extends RuntimeException {
    public EmailNotExistsException() {
        super("가입되지 않은 이메일 입니다.");
    }
}