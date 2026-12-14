package com.straumann.common.exception;

import com.straumann.common.exception.enums.ExceptionEnum;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@NoArgsConstructor
public class CommonExceptions extends RuntimeException {

    protected String code;
    protected String message;
    private Object data;
    protected HttpStatus httpStatus = HttpStatus.BAD_REQUEST;

    /**
     * @deprecated ExceptionCode enum을 통해 Exception을 throw하는 것을 권장
     */
    @Deprecated
    public CommonExceptions(String code, String message) {
        super(message);
        this.code = code;
        this.message = message;
    }

    /**
     * • Exception code 및 message를 관리하는 ExceptionCode enum에 item 추가 후 해당 enum을 통해 throw 할 것<br/> •
     * CommonException에 직접 code와 message를 삽입하는 방식은 지양
     */
    public CommonExceptions(ExceptionEnum exceptionCode) {
        super(exceptionCode.getMessage());
        this.code = exceptionCode.getCode();
        this.message = exceptionCode.getMessage();
    }

    public CommonExceptions(String message, HttpStatus status) {
        super(message);
        this.httpStatus = status;
        this.code = "E999999";
        this.message = message;
    }

    public CommonExceptions(ExceptionEnum exceptionCode, HttpStatus status) {
        super(exceptionCode.getMessage());
        this.httpStatus = status;
        this.code = exceptionCode.getCode();
        this.message = exceptionCode.getMessage();
    }

    public CommonExceptions(ExceptionEnum exceptionCode, String additionalMessage) {
        super(exceptionCode.getMessage());
        this.code = exceptionCode.getCode();
        this.message = exceptionCode.getMessage() + additionalMessage;
    }

    public static enum Fb {앞, 뒤}

    public CommonExceptions(ExceptionEnum exceptionCode, String additionalMessage, Fb fb,
                            HttpStatus status) {
        super(exceptionCode.getMessage());
        this.httpStatus = status;
        this.code = exceptionCode.getCode();
        this.message = fb == Fb.앞 ? additionalMessage + exceptionCode.getMessage()
                : exceptionCode.getMessage() + additionalMessage;
    }

    public CommonExceptions(ExceptionEnum exceptionCode, Object data) {
        super(exceptionCode.getMessage());
        this.code = exceptionCode.getCode();
        this.message = exceptionCode.getMessage();
        this.data = data;
    }

    public CommonExceptions(Exception e) {
        super(e.getMessage());
        this.code = "E999999";
        this.message = e.getMessage();
        this.data = null;
    }


}
