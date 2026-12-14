package com.healingsam.angeljournal.user.auth.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReissueRes {

    @Schema(description = "액세스 토큰")
    private String accessToken;

    @Schema(description = "JWT access token claims (발급된 accessToken 과 동일)")
    private Map<String, Object> claim;

    @JsonIgnore
    private String refreshToken;
}
