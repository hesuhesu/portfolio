package com.material.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UpdMemberRoleReq {
    @NotNull
    @Min(1)
    @Schema(description = "현장 pk(현장 상세니깐 그 현장의 정보를 알아야함)")
    private Long siteId;
    @Schema(description = "바꿀 사람의 uid")
    private String uid;
    @Schema(description = "변경할 직무")
    private String job;
    @Schema(description = "변경할 권한(3이면 대표관리자, 4이면 일반관리자, 5이면 팀원)")
    private String role;
    @Schema(description = "바꿀 팀 pk (권한이 5일때만 가능)")
    private Long teamId;
    @Schema(description = "단가·금액 조회(Lv4/Lv5, role 유지 시만 적용)")
    private Boolean canViewPrice;
}
