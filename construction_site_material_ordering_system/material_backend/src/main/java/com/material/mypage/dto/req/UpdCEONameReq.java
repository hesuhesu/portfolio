package com.material.mypage.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdCEONameReq {
    @Schema(description = "바꿀 회사 대표명")
    private String CEOName;
}
