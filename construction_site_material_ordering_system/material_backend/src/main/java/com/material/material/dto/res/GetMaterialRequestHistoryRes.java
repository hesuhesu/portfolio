package com.material.material.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetMaterialRequestHistoryRes {
    @Schema(description = "변경날짜(시, 분, 초 까지 포함)")
    private String createdAt;
    @Schema(description = "상태처리자")
    private String changer;
    @Schema(description = "상태")
    private String status;
    @Schema(description = "코멘트")
    private String comment;
}
