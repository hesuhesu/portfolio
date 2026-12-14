package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class InvalidFormException extends CommonException{
    public InvalidFormException(String message) {
        this.code = ExceptionCode.INVALID_FORM.getCode();
        this.message = ExceptionCode.INVALID_FORM.getMessage() + message;
    }

    public InvalidFormException(String message1, String message2) {
        this.code = ExceptionCode.INVALID_FORM.getCode();
        this.message = message1 + message2;
    }
}
