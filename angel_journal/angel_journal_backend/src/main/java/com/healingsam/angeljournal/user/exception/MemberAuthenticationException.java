package com.healingsam.angeljournal.user.exception;

import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;

public class MemberAuthenticationException extends CommonException {

    public MemberAuthenticationException() {
        this.code = ExceptionCode.INVALID_AUTHENTICATION.getCode();
        this.message = ExceptionCode.INVALID_AUTHENTICATION.getMessage();
    }

    public MemberAuthenticationException(String message) {
        this.code = ExceptionCode.INVALID_AUTHENTICATION.getCode();
        this.message = message + ExceptionCode.INVALID_AUTHENTICATION.getMessage();
    }
}
