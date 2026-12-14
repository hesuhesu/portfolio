package com.material.purchase.dto.req;

import com.material.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SearchPurchaseRequestReq extends PaginationReq {
    @Schema(description = "검색어")
    private String keyword;
    @Schema(description = "구분(1: 전체 / 2: 주자재 / 3: 소모자재 및 기타)")
    private String gubun;
    @Schema(description = "요청 팀 검색어")
    private String requestTeam;
    @Schema(description = "상태 검색어")
    private String status;
    @Schema(description = "품목 검색어 옵션 포함 여부")
    private Boolean categoryOption;
    @Schema(description = "요청자 검색어 옵션 포함 여부")
    private Boolean requesterOption;
    @Schema(description = "수량 검색어 옵션 포함 여부")
    private Boolean quantityOption;
    @Schema(description = "금액 검색어 옵션 포함 여부")
    private Boolean amountOption;
}
