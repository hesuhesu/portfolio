package com.material.purchase.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetDownloadPurchaseRequestDataReq {
    @Schema(description = "상태 (1 전체 / 2 주자재 / 3 소모자재 및 기타)")
    private Long gubun;
}
