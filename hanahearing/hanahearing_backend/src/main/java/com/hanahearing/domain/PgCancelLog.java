package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@Builder
public class PgCancelLog {
    @Schema(description = "PG 취소 로그 ID")
    private Long pgCancelLogId;

    @Schema(description = "주문 ID")
    private Long ordersId;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "삭제 일시")
    private LocalDateTime deletedAt;

    @Schema(description = "결과 코드")
    private String resultCode;

    @Schema(description = "결과 메시지")
    private String resultMsg;

    @Schema(description = "취소 일자")
    private String cancelDate;

    @Schema(description = "취소 시간")
    private String cancelTime;

    @Schema(description = "현금영수증 취소 번호")
    private String cshrCancelNum;

    @Schema(description = "상세 결과 코드")
    private String detailResultCode;

    @Schema(description = "영수증 정보")
    private String receiptInfo;

    @Schema(description = "거래 ID (TID)")
    private String tid;

    @Schema(description = "취소 완료 일시")
    private LocalDateTime canceledAt;

    @Schema(description = "취소 유형")
    private String cancelType;

    @Schema(description = "부분 취소 요청 일자")
    private String prtcDate;

    @Schema(description = "신규 거래 ID")
    private String newTid;

    @Schema(description = "원 거래 ID")
    private String prtcTid;

    @Schema(description = "부분 취소 금액")
    private String prtcPrice;

    @Schema(description = "부분 취소 잔액")
    private String prtcRemains;

    @Schema(description = "부분 취소 횟수")
    private String prtcCnt;

    @Schema(description = "부분 취소 유형")
    private String prtcType;

    @Schema(description = "부분취소 시 취소된 포인트 금액")
    private String pointAmount;

    @Schema(description = "부분취소 시 취소된 할인 금액")
    private String discountAmount;

    @Schema(description = "부분취소 시 취소된 여신 금액")
    private String creditAmount;

    @Schema(description = "현금영수증 발행 대상 금액")
    private String cashReceiptAmount;
}
