package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class ExceededLengthException extends CommonException{
    public ExceededLengthException(String message) {
        this.code = ExceptionCode.EXCEEDED_MAX_LENGTH.getCode();
        this.message = message + ExceptionCode.EXCEEDED_MAX_LENGTH.getMessage();
    }
}
