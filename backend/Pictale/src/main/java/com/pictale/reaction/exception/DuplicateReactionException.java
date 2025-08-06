package com.pictale.reaction.exception;

public class DuplicateReactionException extends RuntimeException{
    public DuplicateReactionException(){
        super("이미 이 그림책에 반응을 남겼습니다.");
    }
}
