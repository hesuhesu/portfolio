package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class SmsDetail {
    @Schema(description = "SMS 데이터 ID")
    private Integer smsDetailId;

    @Schema(description = "메시지 고유 ID")
    private String mid;

    @Schema(description = "메시지 타입")
    private String msgType;

    @Schema(description = "내용")
    private String content;

    @Schema(description = "예약 발송 일시")
    private LocalDateTime reservationAt;

    @Schema(description = "발신 번호")
    private String senderNumber;

    @Schema(description = "수신 번호")
    private String receiverNumber;

    @Schema(description = "고객 ID")
    private Long customerId;

    @Schema(description = "SMS 타입 R : 예약(Reservation), D : 상담(Discussion), C : 기기점검(Check), W : 보증만료(Warranty end)")
    private String smsType;

    @Schema(description = "발신자 번호 ID")
    private Integer senderNumbersId;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "삭제 일시")
    private LocalDateTime deletedAt;

    @Schema(description = "예약 관련 상태, D : 기본값(Default), C : (Canceled)")
    private String scheduledType;

    @Schema(description = "예약 ID")
    private Integer reservationId;

    @Schema(description = "상담 ID")
    private Integer discussionId;

    @Schema(description = "점검 ID")
    private Integer checkId;

    @Schema(description = "보증 ID")
    private Integer warrantyId;

    @Schema(description = "등록일시")
    private LocalDateTime sendAt;
}
