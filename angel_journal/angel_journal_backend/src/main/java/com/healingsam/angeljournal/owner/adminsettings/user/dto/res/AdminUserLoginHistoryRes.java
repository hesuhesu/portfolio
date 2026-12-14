package com.healingsam.angeljournal.owner.adminsettings.user.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "회원 로그인 이력")
public class AdminUserLoginHistoryRes {

    @Schema(description = "로그인 일시 (YYYYMMDDHHmm)", example = "202501171430")
    private String loginDt;

    @Schema(description = "로그인 IP", example = "192.168.1.100")
    private String loginIp;

    @Schema(description = "지역", example = "서울")
    private String region;

    @Schema(description = "브라우저", example = "Chrome")
    private String browser;

    @Schema(description = "국가", example = "대한민국")
    private String country;

}
