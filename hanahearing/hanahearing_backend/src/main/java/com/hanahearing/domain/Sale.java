package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Sale {

    @Schema(description = "판매ID")
    private Long saleId;

    @Schema(description = "판매 번호")
    private String saleCode;

    @Schema(description = "판매 상태, PENDING - 결제 전 / INPROGRESS - 결제 중 / PAID - 결제 완료 / CANCELED - 판매 취소")
    private String saleStatus;

    @Schema(description = "고객ID")
    private Long customerId;

    @Schema(description = "센터ID")
    private Integer franchiseId;

    @Schema(description = "판매일")
    private LocalDateTime saleDate;

    @Schema(description = "담당자")
    private Integer managerId;

    @Schema(description = "인도예정일")
    private LocalDate deliveryDate;

    @Schema(description = "인도 완료 여부 (true: 인도 완료, false: 인도 미완료)")
    private Boolean isDelivered;

    @Schema(description = "서명 원본 경로")
    private String signatureOriginal;

    @Schema(description = "업로드된 서명 경로")
    private String signatureUploaded;

    @Schema(description = "코멘트")
    private String comment;

    @Schema(description = "등록일시")
    private LocalDateTime createdDate;

    @Schema(description = "인도완료일시")
    private LocalDateTime deliveredDate;

    @Schema(description = "신청 완료 여부 (true: 신청 완료, false: 미완료)")
    private Boolean isApplied;

    @Schema(description = "신청완료일시")
    private LocalDateTime appliedDate;

    @Schema(description = "신청 서명 원본 경로")
    private String signatureApplyOriginal;

    @Schema(description = "업로드된 신청 서명 경로")
    private String signatureApplyUploaded;

    @Schema(description = "판매 상태명")
    public String getSaleStatusName() {
        if (saleStatus == null) return "";
        return switch (saleStatus) {
            case "PENDING" -> "결제 전";
            case "INPROGRESS" -> "결제 중";
            case "PAID" -> "결제 완료";
            case "CANCELED" -> "판매 취소";
            default -> saleStatus;
        };
    }
}
