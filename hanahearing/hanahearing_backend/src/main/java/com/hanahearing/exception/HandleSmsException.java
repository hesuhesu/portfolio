package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class HandleSmsException extends CommonException{
    public HandleSmsException(ExceptionCode code){
        this.code = code.toString();
        this.message = code.getMessage();
    }

    //  NOTE : message만 커스텀
    public HandleSmsException(ExceptionCode code, String message){
        this.code = code.toString();
        this.message = message + code.getMessage();
    }
}
