package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class ExcelParsingException extends RuntimeException {

    private final String code;

    public ExcelParsingException(ExceptionCode code, int rowIndex, String detailMessage) {
        super("엑셀 " + rowIndex + "행: " + detailMessage);
        this.code = code.getCode();
    }

    public String getCode() {
        return code;
    }
}
