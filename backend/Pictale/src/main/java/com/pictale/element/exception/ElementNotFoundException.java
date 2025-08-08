package com.pictale.element.exception;

import com.pictale.common.exception.CustomException;
import com.pictale.common.exception.ErrorCode;

public class ElementNotFoundException extends CustomException {

    public ElementNotFoundException() {
        super(ErrorCode.ELEMENT_NOT_FOUND);
    }
}
