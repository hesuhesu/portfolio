package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Repair {

    // TO-DO : 후입금 구현을 위해 임시 제작, 수정 필요
    @Schema(description = "수리 ID")
    private Integer repairId;

    @Schema(description = "고객 ID")
    private Long customerId;

    @Schema(description = "수리 접수일")
    private LocalDate repairDate;

    @Schema(description = "수리 유형")
    private String repairType;

    @Schema(description = "결제 유형")
    private String paymentType;

    @Schema(description = "보청기 정보 ID")
    private Long hearingAidInfoId;

    @Schema(description = "제품 증상")
    private String productSymtoms;

    @Schema(description = "쉘 리워크 색상")
    private String shellReworkColor;

    @Schema(description = "쉘 리워크 방향")
    private String shellReworkSide;

    @Schema(description = "쉘 리워크 옵션")
    private String shellReworkOption;

    @Schema(description = "수리 비용")
    private Long repairPrice;

    @Schema(description = "제품 ID")
    private Long productId;

    @Schema(description = "수리 상태")
    private String status;

    @Schema(description = "시리얼 번호")
    private String serialNumber;

    @Schema(description = "재고 ID")
    private Long inventoryId;
}
