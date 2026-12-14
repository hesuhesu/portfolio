package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class EmailException extends CommonException{
    public EmailException() {
        this.code = ExceptionCode.MAIL_FAILED.getCode();
        this.message = ExceptionCode.MAIL_FAILED.getMessage();
    }
}
