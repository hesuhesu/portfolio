package com.hanahearing_mobile.ema.exception;

import com.hanahearing_mobile.common.exception.enums.ExceptionCode;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

/** EMA 도메인 예외 코드 — {@link ExceptionCode} 구현 */
@Getter
@RequiredArgsConstructor
public enum EmaExceptionCode implements ExceptionCode {

    EMA_NOT_FOUND("E060001", "EMA 기록을 찾을 수 없습니다.", HttpStatus.NOT_FOUND),
    ROUND_NOT_FOUND("E060002", "EMA 회차를 찾을 수 없습니다.", HttpStatus.NOT_FOUND),
    ALREADY_COMPLETED("E060003", "이미 완료된 회차입니다.", HttpStatus.BAD_REQUEST),
    UNAVAILABLE_TIME("E060004", "기록이 불가능한 시간입니다.", HttpStatus.BAD_REQUEST),
    ROUND_ALREADY_EXISTS("E060005", "이미 기록되었습니다.", HttpStatus.CONFLICT),
    FILE_SAVE_FAILED("E060006", "파일 저장에 실패했습니다.", HttpStatus.INTERNAL_SERVER_ERROR),
    STT_UNAVAILABLE("E060007", "음성 변환 서비스를 사용할 수 없습니다.", HttpStatus.SERVICE_UNAVAILABLE),
    FCM_SEND_FAILED("E060008", "FCM 알림 발송에 실패했습니다.", HttpStatus.INTERNAL_SERVER_ERROR),
    STT_REFINE_FAILED("E060009", "전사 보정에 실패했습니다.", HttpStatus.SERVICE_UNAVAILABLE);

    private final String code;
    private final String message;
    private final HttpStatus httpStatus;
}
