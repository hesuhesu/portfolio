package com.hanahearing.insurance.controller.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * 고객 구매 제품 목록 응답 DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "고객 구매 제품 정보")
public class CustomerPurchasedProductResponse {
    
    @Schema(description = "제품 ID", example = "101")
    private Long productId;
    
    @Schema(description = "제품명", example = "오티콘 More 1")
    private String productName;
    
    @Schema(description = "금액", example = "2500000")
    private BigDecimal amount;

    @Schema(description = "구매일", example = "2025-01-01")
    private LocalDate buyDt;

    @Schema(description = "제조사 ID", example = "101")
    private Long manufacturerId;


    private Long saleId;
}