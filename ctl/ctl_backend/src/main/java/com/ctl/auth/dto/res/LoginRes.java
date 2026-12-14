package com.ctl.auth.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class LoginRes {
    @Schema(description = "액세스 토큰")
    private String accessToken;
    @Schema(description = "로그인 ID")
    private String loginId;
    @Schema(description = "권한")
    private String role;
    @Schema(description = "로그인 pk")
    private Long id;

    /** httpOnly 쿠키로만 전달 — JSON 응답 제외 */
    @JsonIgnore
    private String refreshToken;
}
