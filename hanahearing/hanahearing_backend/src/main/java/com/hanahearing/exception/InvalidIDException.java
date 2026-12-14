package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class InvalidIDException extends CommonException{
    public InvalidIDException() {
        this.code = ExceptionCode.INVALID_LOGIN_ID.getCode();
        this.message = ExceptionCode.INVALID_LOGIN_ID.getMessage();
    }
}
