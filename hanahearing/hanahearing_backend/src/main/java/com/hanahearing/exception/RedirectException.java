package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class RedirectException extends CommonException {
    public RedirectException() {
        this.code = ExceptionCode.FAILED_REDIRECTION.getCode();
        this.message = ExceptionCode.FAILED_REDIRECTION.getMessage();
    }
}
