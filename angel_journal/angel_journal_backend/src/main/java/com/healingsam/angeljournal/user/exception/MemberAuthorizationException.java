package com.healingsam.angeljournal.user.exception;


import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;

public class MemberAuthorizationException extends CommonException {

    public MemberAuthorizationException(String message) {
        this.code = ExceptionCode.INVALID_AUTHORIZATION.getCode();
        this.message = message + ExceptionCode.INVALID_AUTHORIZATION.getMessage();
    }
}
