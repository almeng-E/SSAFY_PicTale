package com.pictale.common.image.exception;


import com.pictale.common.exception.CustomException;
import com.pictale.common.exception.ErrorCode;

public class FileNotFoundException extends CustomException {

    public FileNotFoundException(String detailMessage) {
        super(ErrorCode.INVALID_INPUT_VALUE);
        addSuppressed(new Throwable(detailMessage));
    }


}
