package com.pictale.bookmark.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.CONFLICT)
public class AlreadyBookmarkedException extends RuntimeException{
    public AlreadyBookmarkedException(){
        super("이미 북마크된 그림책입니다.");
    }
}
