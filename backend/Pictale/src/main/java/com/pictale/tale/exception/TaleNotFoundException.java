package com.pictale.tale.exception;

public class TaleNotFoundException extends RuntimeException {
    public TaleNotFoundException() {
        super("존재하지 않는 그림책입니다.");
    }
}
