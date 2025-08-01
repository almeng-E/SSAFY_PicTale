package com.pictale.auth.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.UNAUTHORIZED)
public class RefreshTokenInvalidException extends RuntimeException{
    public RefreshTokenInvalidException(){
        super("Refreshtoken이 일치하지 않습니다");
    }
}
