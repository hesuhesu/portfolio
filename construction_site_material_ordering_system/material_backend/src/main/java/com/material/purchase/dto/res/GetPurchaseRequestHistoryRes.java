package com.material.purchase.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetPurchaseRequestHistoryRes {
    @Schema(description = "변경날짜")
    private String createdAt;
    @Schema(description = "상태처리자")
    private String changer;
    @Schema(description = "상태")
    private String status;
    @Schema(description = "코멘트")
    private String comment;
}
