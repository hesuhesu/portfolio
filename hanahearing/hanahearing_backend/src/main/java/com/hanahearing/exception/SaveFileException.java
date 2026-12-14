package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class SaveFileException extends CommonException {
    public SaveFileException(){
        this.code = ExceptionCode.SAVE_FILE_FAILED.getCode();
        this.message = ExceptionCode.SAVE_FILE_FAILED.getMessage();
    }
}

