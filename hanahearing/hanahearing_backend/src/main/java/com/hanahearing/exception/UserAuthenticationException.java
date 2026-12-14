package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class UserAuthenticationException extends CommonException{
    public UserAuthenticationException() {
        this.code = ExceptionCode.INVALID_AUTHENTICATION.getCode();
        this.message = ExceptionCode.INVALID_AUTHENTICATION.getMessage();
    }

    public UserAuthenticationException(String message) {
        this.code = ExceptionCode.INVALID_AUTHENTICATION.getCode();
        this.message = message + ExceptionCode.INVALID_AUTHENTICATION.getMessage();
    }
}
