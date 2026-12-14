package com.straumann.user.auth.dto.req;

import com.straumann.user.auth.annotation.ValidPassword;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RefreshPasswordReq {
    @Schema(description = "비밀번호 재설정할 코드")
    private String code;
    @Schema(description = "인증코드")
    private String authCode;
    @ValidPassword
    @Schema(description = "재설정할 비밀번호")
    private String password;
}
