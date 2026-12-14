package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class InvalidPWException extends CommonException{
    public InvalidPWException(){
        this.code = ExceptionCode.INVALID_PASSWORD.getCode();
        this.message = ExceptionCode.INVALID_PASSWORD.getMessage();
    }
}
