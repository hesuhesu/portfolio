package com.hanahearing.exception;

import com.hanahearing.exception.enums.ExceptionCode;

public class OrdersException extends CommonException {
    public OrdersException(ExceptionCode code) {
        this.code = code.getCode();
        this.message = code.getMessage();
    }
}
