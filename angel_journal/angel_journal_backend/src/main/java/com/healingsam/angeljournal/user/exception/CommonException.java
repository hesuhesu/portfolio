package com.healingsam.angeljournal.user.exception;


import com.healingsam.angeljournal.user.auth.enums.TokenType;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@NoArgsConstructor
public class CommonException extends RuntimeException {

    protected String code;
    protected String message;
    private Object data;
    protected HttpStatus httpStatus = HttpStatus.BAD_REQUEST;

    /**
     * @deprecated ExceptionCode enum을 통해 Exception을 throw하는 것을 권장
     */
    @Deprecated
    public CommonException(String code, String message) {
        super(message);
        this.code = code;
        this.message = message;
    }

    /**
     * • Exception code 및 message를 관리하는 ExceptionCode enum에 item 추가 후 해당 enum을 통해 throw 할 것<br/> •
     * CommonException에 직접 code와 message를 삽입하는 방식은 지양
     */
    public CommonException(ExceptionCode exceptionCode) {
        super(exceptionCode.getMessage());
        this.code = exceptionCode.getCode();
        this.message = exceptionCode.getMessage();
    }

    public CommonException(String message, HttpStatus status) {
        super(message);
        this.httpStatus = status;
        this.code = "E999999";
        this.message = message;
    }

    public CommonException(ExceptionCode exceptionCode, HttpStatus status) {
        super(exceptionCode.getMessage());
        this.httpStatus = status;
        this.code = exceptionCode.getCode();
        this.message = exceptionCode.getMessage();
    }

    public CommonException(ExceptionCode exceptionCode, String additionalMessage) {
        super(exceptionCode.getMessage());
        this.code = exceptionCode.getCode();
        this.message = exceptionCode.getMessage() + additionalMessage;
    }

    public static enum Fb {앞, 뒤}

    public CommonException(ExceptionCode exceptionCode, String additionalMessage, Fb fb,
        HttpStatus status) {
        super(exceptionCode.getMessage());
        this.httpStatus = status;
        this.code = exceptionCode.getCode();
        this.message = fb == Fb.앞 ? additionalMessage + exceptionCode.getMessage()
            : exceptionCode.getMessage() + additionalMessage;
    }

    public CommonException(ExceptionCode exceptionCode, Object data) {
        super(exceptionCode.getMessage());
        this.code = exceptionCode.getCode();
        this.message = exceptionCode.getMessage();
        this.data = data;
    }

    public CommonException(Exception e) {
        super(e.getMessage());
        this.code = "E999999";
        this.message = e.getMessage();
        this.data = null;
    }


}
