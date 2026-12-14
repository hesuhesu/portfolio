package com.straumann.user.auth.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class IsCorrectCodeNoAuthReq {
    @Schema(description = "코드")
    private String code;
    @Schema(description = "인증번호")
    private String authCode;
}
