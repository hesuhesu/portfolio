package com.material.material.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdateMaterialRequestStatusReq {
    @Hidden
    @Schema(description = "변경할 상태")
    private String status;
    @Schema(description = "수량(지급 완료시에는 지급 수량으로 채우면 됩니다.)")
    private Long quantity;
    @Hidden
    @Schema(description = "부족 수량")
    private Long shortenQuantity;
    @Schema(description = "코멘트")
    private String comment;
}
