package com.straumann.user.auth.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CreateAccountReq {
    @Schema(description = "아이디")
    private String uid;
    @Schema(description = "비밀번호")
    private String password;
    @Schema(description = "권한")
    private String role;
}
