package com.hanahearing.account.deposit.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.sql.Date;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "예치금 사용 상세 내역 DTO")
public class DepositDetailData {

    @Schema(description = "일자")
    private LocalDate date;
    @Schema(description = "구분")
    private String type;
    @Schema(description = "분류(상품분류)")
    private String productType;
    @Schema(description = "상품명")
    private String productName;
    @Schema(description = "단가")
    private Long unitPrice;
    @Schema(description = "수량")
    private Integer quantity;
    @Schema(description = "결제금액")
    private Long paidAmount;

}
