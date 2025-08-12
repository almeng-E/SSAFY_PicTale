package com.pictale.sentence.exception;

public class SentenceNotFoundException extends RuntimeException {
    public SentenceNotFoundException() {
        super("존재하지 않는 문장입니다.");
    }
}
