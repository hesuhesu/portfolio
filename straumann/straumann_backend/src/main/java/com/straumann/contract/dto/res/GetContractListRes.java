package com.straumann.contract.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetContractListRes {
    @Schema(description = "계약 PK")
    private Long contractId;
    @Schema(description = "대상 거래처 code")
    private String code;
    @Schema(description = "계약일자")
    private LocalDate contractDate;
    @Schema(description = "패키지 종류")
    private Long kindOfPackage;
    @Schema(description = "계약 금액")
    private Long contractAmount;
    @Schema(description = "출고 가능금액")
    private Long availableAmount;
    @Schema(description = "총 사용금액")
    private Long usedAmount;
    @Schema(description = "남은 잔액")
    private Long remainingAmount;
    @Schema(description = "계약 url")
    private String url;
    @Schema(description = "계약 이미지 원본 이름")
    private String originalImageName;
    @Schema(description = "등록일자")
    private LocalDateTime createdAt;
    @Schema(description = "수정일자")
    private LocalDateTime updatedAt;
}
