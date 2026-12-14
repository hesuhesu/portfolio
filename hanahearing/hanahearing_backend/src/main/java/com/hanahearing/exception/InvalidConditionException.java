package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class InvalidConditionException extends CommonException{
    public InvalidConditionException(){
        this.code = ExceptionCode.INVALID_CONDITION.getCode();
        this.message = ExceptionCode.INVALID_CONDITION.getMessage();
    }

    public InvalidConditionException(String message){
        this.code = ExceptionCode.INVALID_CONDITION.getCode();
        this.message = message;
    }
}
