package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class UserAuthorizationException extends CommonException{
    public UserAuthorizationException(String message) {
        this.code = ExceptionCode.INVALID_AUTHORIZATION.getCode();
        this.message = message + ExceptionCode.INVALID_AUTHORIZATION.getMessage();
    }
}
