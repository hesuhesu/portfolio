package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;


@Data
@AllArgsConstructor
@Builder
public class PaymentCancelFailLog {
    @Schema(description = "결제 취소 실패 로그 ID")
    private Long paymentCancelFailLogId;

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

    @Schema(description = "타임스탬프")
    private String timestamp;

    @Schema(description = "거래 ID (TID)")
    private String tid;

    @Schema(description = "가맹점 ID (MID)")
    private String mid;

    @Schema(description = "주문 번호 (OID)")
    private String oid;

    @Schema(description = "선택 결제 수단")
    private String selectPayMethod;

    @Schema(description = "취소 요청 금액")
    private Long amount;
}
