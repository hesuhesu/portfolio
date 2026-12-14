package com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.healingsam.angeljournal.common.enums.MenuInfo;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 접속자 집계 - 실시간 접속자 명단 응답 DTO (테이블3)
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "실시간 접속자 명단")
public class UserAggregateRealtimeUserRes {

    @Schema(description = "접속 IP 주소", example = "192.168.0.1")
    private String ip;

    @Schema(description = "지역 (국가 + 지역)", example = "대한민국 서울")
    private String region;

    @Schema(description = "학교명", example = "금천초등학교")
    private String schoolName;

    @Schema(description = "사용자명 (암호화 해제)", example = "홍길동")
    private String userName;

    @Schema(hidden = true)
    @JsonIgnore
    private MenuInfo currentPage;

     @Schema(description = "현재 페이지 상위 메뉴명")
     private String currentUpperMenu;

    @Schema(description = "현재 페이지 하위 메뉴명")
    private String currentSubMenu;

    @Schema(description = "접속 브라우저", example = "Chrome 120.0")
    private String browser;
}
