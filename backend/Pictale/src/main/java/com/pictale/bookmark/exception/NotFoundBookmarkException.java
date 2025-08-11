package com.pictale.bookmark.exception;

public class NotFoundBookmarkException extends RuntimeException{
    public NotFoundBookmarkException(){
        super("북마크된 그림책이 없습니다.");
    }
}
