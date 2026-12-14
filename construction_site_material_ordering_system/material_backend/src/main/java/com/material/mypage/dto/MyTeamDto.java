package com.material.mypage.dto;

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
public class MyTeamDto {
    @Schema(description = "그 팀의 현장 pk")
    private Long siteId;
    @Schema(description = "현장 이름")
    private String siteName;
    @Schema(description = "내가 팀원으로 일할 팀 pk")
    private Long teamId;
    @Schema(description = "팀명")
    private String teamName;
    @Schema(description = "직무")
    private String job;
    @Schema(description = "상태 (1이면 대기, 2이면 승인 3이면 반려)")
    private String status;
    @Schema(description = "권한(레벨)")
    private String role;
    @Schema(description = "현장 활성화 여부(1이면 활성화, 2이면 비활성화)")
    private String siteStatus;
    @Schema(description = "현장 최근 수정 시각")
    private LocalDateTime updatedAt;
    @Schema(description = "현장 생성 시각")
    private LocalDateTime createdAt;
    @Schema(description = "단가·금액 조회(DB 저장값)")
    private Boolean canViewPrice;
}
