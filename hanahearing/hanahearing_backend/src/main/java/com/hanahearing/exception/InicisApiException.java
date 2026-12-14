package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class InicisApiException extends CommonException {
    public InicisApiException(ExceptionCode code) {
        this.code = code.getCode();
        this.message = code.getMessage();
    }

    public InicisApiException(ExceptionCode code, String resultCode, String resultMsg){
        this.code = code.getCode();
        this.message = resultCode + "," + resultMsg + "," + code.getMessage();
    }
}
