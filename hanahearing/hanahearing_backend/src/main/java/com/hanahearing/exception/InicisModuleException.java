package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class InicisModuleException extends CommonException{
    public InicisModuleException() {
        this.code = ExceptionCode.FAILED_USING_INICIS_MODULE.getCode();
        this.message = ExceptionCode.FAILED_USING_INICIS_MODULE.getMessage();
    }
}
