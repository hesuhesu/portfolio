package com.ctl.auth.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** accessToken 재발급 응답 */
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class AccessTokenRes {

    @Schema(description = "액세스 토큰")
    private String accessToken;
}
