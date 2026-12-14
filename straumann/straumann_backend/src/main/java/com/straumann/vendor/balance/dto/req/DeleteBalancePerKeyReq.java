package com.straumann.vendor.balance.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DeleteBalancePerKeyReq {
    @Schema(description = "삭제할 balance의 identifyKey")
    private String identifyKey;
}
