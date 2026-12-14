package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class DuplicateDataException extends CommonException{
    public DuplicateDataException() {
        this.code = ExceptionCode.DUPLICATE_DATA.getCode();
        this.message = ExceptionCode.DUPLICATE_DATA.getMessage();
    }

    public DuplicateDataException(String message) {
        this.code = ExceptionCode.DUPLICATE_DATA.getCode();
        this.message = message + ExceptionCode.DUPLICATE_DATA.getMessage();
    }
}
