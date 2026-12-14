package com.hanahearing.domain.enums;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum CallStatus {
    RECEIVE_WAITING("수신 대기"),
    RECEIVE_ING("수신 중"),
    RECEIVE_MISS("수신 부재 중"),
    RECEIVE_END("수신 종료"),
    SEND_WAITING("발신 대기"),
    SEND_ING("발신 중"),
    SEND_MISS("발신 부재 중"),
    SEND_END("발신 종료"),
    ON_CALL("통화 중")
    ;

    private final String description;
}
