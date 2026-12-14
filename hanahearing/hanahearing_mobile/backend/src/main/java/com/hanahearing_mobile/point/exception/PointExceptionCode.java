package com.hanahearing_mobile.point.exception;

import com.hanahearing_mobile.common.exception.enums.ExceptionCode;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

/** 포인트 도메인 예외 코드 — {@link ExceptionCode} 구현 */
@Getter
@RequiredArgsConstructor
public enum PointExceptionCode implements ExceptionCode {

	INVALID_AMOUNT("E050001", "포인트 금액이 올바르지 않습니다.", HttpStatus.BAD_REQUEST),
	INSUFFICIENT_BALANCE("E050002", "포인트 잔액이 부족합니다.", HttpStatus.BAD_REQUEST),
	INVALID_AUTHENTICATION("E050003", "인증에 실패했습니다.", HttpStatus.UNAUTHORIZED),
	GIFT_NOT_FOUND("E050004", "교환 상품을 찾을 수 없습니다.", HttpStatus.NOT_FOUND),
	COUPON_NOT_FOUND("E050005", "쿠폰을 찾을 수 없습니다.", HttpStatus.NOT_FOUND),
	COUPON_NOT_AVAILABLE("E050006", "사용할 수 없는 쿠폰입니다.", HttpStatus.BAD_REQUEST),
	CASH_EXCHANGE_NOT_ALLOWED("E050007", "포인트 환전은 별도 신청으로 진행해 주세요.", HttpStatus.BAD_REQUEST);

	private final String code;
	private final String message;
	private final HttpStatus httpStatus;
}
