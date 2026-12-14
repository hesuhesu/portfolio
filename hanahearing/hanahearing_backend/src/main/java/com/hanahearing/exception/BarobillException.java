package com.hanahearing.exception;


import static com.hanahearing.exception.enums.BarobillExceptionCode.getMessageByCode;
import static com.hanahearing.exception.enums.ExceptionCode.BAROBILL_EXCEPTION;

import com.hanahearing.exception.enums.ExceptionCode;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class BarobillException extends RuntimeException {

  protected String code;
  protected String message;

  public BarobillException(Integer barobillExceptionCode){
    super(getMessageByCode(barobillExceptionCode));
    this.code = BAROBILL_EXCEPTION.getCode();
    this.message = getMessageByCode(barobillExceptionCode);
  }
}
