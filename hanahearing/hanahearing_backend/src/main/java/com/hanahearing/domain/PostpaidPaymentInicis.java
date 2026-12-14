package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;


@Data
@AllArgsConstructor
@Builder
public class PostpaidPaymentInicis {
    @Schema(description = "이니시스 결제 ID")
    private Long postpaidPaymentInicisId;

    @Schema(description = "후입금 ID 리스트")
    private String postpaidIds;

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

    @Schema(description = "거래 ID (TID)")
    private String tid;

    @Schema(description = "주문 번호 (OID)")
    private String oid;

    @Schema(description = "총 결제 금액")
    private String totPrice;

    @Schema(description = "상품 이름")
    private String goodName;

    @Schema(description = "결제 방법")
    private String payMethod;

    @Schema(description = "결제 승인 일자")
    private String applDate;

    @Schema(description = "결제 승인 시간")
    private String applTime;

    @Schema(description = "이벤트 코드")
    private String eventCode;

    @Schema(description = "구매자 이름")
    private String buyerName;

    @Schema(description = "구매자 전화번호")
    private String buyerTel;

    @Schema(description = "구매자 이메일")
    private String buyerEmail;

    @Schema(description = "고객 이메일")
    private String custEmail;

    @Schema(description = "결제 완료 일시")
    private LocalDateTime paidAt;

    @Schema(description = "결제 금액")
    private Long amount;

    @Schema(description = "가맹점 ID (MID)")
    private String mid;

}