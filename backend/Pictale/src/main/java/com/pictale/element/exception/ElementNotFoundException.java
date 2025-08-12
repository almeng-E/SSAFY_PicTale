package com.pictale.element.exception;

public class ElementNotFoundException extends RuntimeException {

    public ElementNotFoundException() {
        super("존재하지 않는 문장 요소입니다.");
    }
}
