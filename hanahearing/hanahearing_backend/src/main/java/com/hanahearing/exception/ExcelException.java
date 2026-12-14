package com.hanahearing.exception;


import com.hanahearing.exception.enums.ExceptionCode;

public class ExcelException extends CommonException{
    public ExcelException(ExceptionCode code) {
        this.code = code.getCode();
        this.message = code.getMessage();
    }

    public ExcelException(ExceptionCode code, String message) {
        this.code = code.getCode();
        this.message = message;
    }
}
