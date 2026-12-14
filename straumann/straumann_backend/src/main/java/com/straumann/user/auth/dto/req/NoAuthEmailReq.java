package com.straumann.user.auth.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NoAuthEmailReq {
    @Schema(description = "아이디(코드)")
    private String code;
    @Schema(description = "이메일")
    private String uemail;
}
