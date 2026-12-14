package com.material.site.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetSiteRes {
    @Schema(description = "현장 pk", example = "45")
    private Long siteId;
    @Schema(description = "현장명", example = "현장A")
    private String siteName;
    @Schema(description = "현장 코드", example = "ST_2S01010")
    private String siteCode;
    @Schema(description = "대표 관리자 uid", example = "1234567890")
    private String managersUid;
    @Schema(description = "대표 관리자 이름")
    private String managers;
    @Schema(description = "대표 관리자 전화번호")
    private String uphone;
    @Schema(description = "lv3 유저 수")
    private Long lv3UserCount;
    @Schema(description = "lv4 유저 수")
    private Long lv4UserCount;
    @Schema(description = "lv5 유저 수")
    private Long lv5UserCount;
    @Schema(description = "상태", example = "1이면 활성, 2이면 비활성")
    private String status;
}
