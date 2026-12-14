package com.material.mypage.dto.res;

import com.material.common.permission.SitePermissionsRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MyWorkSiteRes {
    @Schema(description = "현장 pk")
    private Long siteId;
    @Schema(description = "현장 명")
    private String siteName;
    @Schema(description = "직급(3이면 현장관리자, 4이면 일반관리자, 5이면 팀원)")
    private String role;
    @Schema(description = "팀 pk")
    private Long teamId;
    @Schema(description = "팀 명")
    private String teamName;
    @Schema(description = "직무")
    private String job;
    @Schema(description = "상태")
    private String status;
    @Schema(description = "현장 활성화 여부(1이면 활성화, 2이면 비활성화)")
    private String siteStatus;
    @Schema(description = "현장 최근 수정 시각")
    private LocalDateTime updatedAt;
    @Schema(description = "현장 생성 시각")
    private LocalDateTime createdAt;
    @Schema(description = "실제 적용 노출 권한(Lv3 이하 전부 true)")
    private SitePermissionsRes permissions;
}
