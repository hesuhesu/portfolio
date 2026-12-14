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
public class MySiteDto {
    @Schema(description = "현장 pk")
    private Long siteId;
    @Schema(description = "현장 명")
    private String siteName;
    @Schema(description = "현장 ROLE (3이면 현장관리자 4이면 일반관리자)")
    private String role;
    @Schema(description = "직무")
    private String job;
    @Schema(description = "상태 (1이면 대기, 2이면 승인, 3이면 반려)")
    private String status;
    @Schema(description = "현장 활성화 여부(1이면 활성화, 2이면 비활성화)")
    private String siteStatus;
    @Schema(description = "현장 최근 수정 시각")
    private LocalDateTime updatedAt;
    @Schema(description = "현장 생성 시각")
    private LocalDateTime createdAt;
    @Schema(description = "단가·금액 조회(DB 저장값)")
    private Boolean canViewPrice;
}
