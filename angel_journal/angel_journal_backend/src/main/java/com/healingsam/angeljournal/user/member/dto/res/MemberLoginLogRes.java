package com.healingsam.angeljournal.user.member.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MemberLoginLogRes {

    @Schema(description = "IP 주소")
    private String ip;

    @Schema(description = "지역 이름")
    private String region;

    @Schema(description = "로그인 일시")
    private String date;

    @Schema(description = "접속 브라우저")
    private String browser;
}
