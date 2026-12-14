package com.straumann.dashboard.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetTransactionRes {
    @Schema(description = "거래일")
    private LocalDate contractDate;
    @Schema(description = "거래처 코드")
    private String code;
    @Schema(description = "거래처명")
    private String name;
    @Schema(description = "품목")
    private String description;
    @Schema(description = "수량")
    private Long orderQuantity;
    @Schema(description = "단가")
    private Long netPrice;
    @Schema(description = "금액")
    private Long netValue;
}
