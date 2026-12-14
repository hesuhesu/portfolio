package com.straumann.contract.dto.req;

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
public class GetContractListReq extends PaginationReq {
    @Schema(description = "거래처 코드")
    private String code;
}
