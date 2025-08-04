package com.pictale.common.image.exception;

import com.pictale.common.exception.CustomException;
import com.pictale.common.exception.ErrorCode;

public class FileStorageException extends CustomException {

    public FileStorageException(String detailMessage, Throwable cause) {
        super(ErrorCode.INTERNAL_SERVER_ERROR);
        addSuppressed(new Throwable(detailMessage));
        initCause(cause);
    }
}
