package com.material.material.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PatchMaterialRequestReq {
    @Schema(description = "거래처")
    private String vendors;
    @Schema(description = "기타메모")
    private String description;
}
