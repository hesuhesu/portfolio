package com.straumann.tax.dto.req;

import com.straumann.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;


@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class GetTaxListReq extends PaginationReq {
    @Schema(description = "거래처 코드")
    private String code;
    @Schema(description = "조회기간 년도")
    private Long year;
}
