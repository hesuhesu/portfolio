package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;
import org.springframework.http.HttpStatus;

public class TokenException extends CommonException{

    public TokenException(ExceptionCode exceptionCode) {
        this.code = exceptionCode.getCode();
        this.message = exceptionCode.getMessage();
        this.httpStatus = HttpStatus.UNAUTHORIZED;
    }
}
