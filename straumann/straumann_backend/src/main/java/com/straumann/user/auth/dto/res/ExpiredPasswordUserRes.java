package com.straumann.user.auth.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ExpiredPasswordUserRes {
    @Schema(description = "uid")
    private String uid;
    @Schema(description = "uemail")
    private String uemail;
}
