package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class DeleteFileException extends CommonException{
    public DeleteFileException(){
        this.code = ExceptionCode.DELETE_FILE_FAILED.getCode();
        this.message = ExceptionCode.DELETE_FILE_FAILED.getMessage();
    }
}
