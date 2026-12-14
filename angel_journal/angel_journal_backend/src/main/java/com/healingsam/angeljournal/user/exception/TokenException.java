package com.healingsam.angeljournal.user.exception;

import com.healingsam.angeljournal.user.auth.enums.TokenType;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@AllArgsConstructor
@NoArgsConstructor
public class TokenException extends CommonException {

    private TokenType type;

    public TokenException(ExceptionCode exceptionCode, TokenType type) {
        this.code = exceptionCode.getCode();
        this.message = exceptionCode.getMessage();
        this.httpStatus = HttpStatus.UNAUTHORIZED;
        this.type = type;
    }
}
