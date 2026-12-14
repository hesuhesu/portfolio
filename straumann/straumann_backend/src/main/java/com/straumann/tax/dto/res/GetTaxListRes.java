package com.straumann.tax.dto.res;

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
public class GetTaxListRes {
    @Schema(description = "세금계산서 pk")
    private Long id;
    @Schema(description = "거래처 코드")
    private String code;
    @Schema(description = "작성일자")
    private LocalDate invoiceDate;
    @Schema(description = "합계금액")
    private Long docAmount;
    @Schema(description = "공급가액")
    private Long baseAmount;
    @Schema(description = "세액")
    private Long taxAmount;
    @Schema(description = "등록일시")
    private LocalDateTime createdAt;
    @Schema(description = "식별자")
    private String identifyKey;
}
