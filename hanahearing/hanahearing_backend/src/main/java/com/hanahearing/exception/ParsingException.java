package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class ParsingException extends CommonException{
    public ParsingException(){
        this.code = ExceptionCode.FAILED_PARSING.getCode();
        this.message = ExceptionCode.FAILED_PARSING.getMessage();
    }

    public ParsingException(String message) {
        this.code = ExceptionCode.FAILED_PARSING.getCode();
        this.message = message + ExceptionCode.FAILED_PARSING.getMessage();
    }
}
