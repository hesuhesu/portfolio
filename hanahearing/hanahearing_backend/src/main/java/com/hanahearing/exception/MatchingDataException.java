package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class MatchingDataException extends CommonException{
    public MatchingDataException(){
        this.code = ExceptionCode.NO_MATCH_DATA.getCode();
        this.message = ExceptionCode.NO_MATCH_DATA.getMessage();
    }

    public MatchingDataException(String message) {
        this.code = ExceptionCode.NO_MATCH_DATA.getCode();
        this.message = message + ExceptionCode.NO_MATCH_DATA.getMessage();
    }
}
