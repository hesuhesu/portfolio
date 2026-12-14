package com.healingsam.angeljournal.user.auth.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class FindPwRes {

    @Schema(description = "비밀번호 변경 용 임시 토큰 ( 유효기간 있음 )")
    private String token;
}
