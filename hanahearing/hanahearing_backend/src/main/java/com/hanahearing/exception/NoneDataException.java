package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class NoneDataException extends CommonException{
    public NoneDataException(String message) {
        this.code = ExceptionCode.NOT_FOUND_ENTITY.getCode();
        this.message = message + ExceptionCode.NOT_FOUND_ENTITY.getMessage();
    }
}
