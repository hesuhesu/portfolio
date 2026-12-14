package com.material.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdStatusMemberReq {
    @Schema(description = "상태값 1 대기, 2 승인, 3 반려")
    private String status;
    
    @Schema(description = "현장 Id")
    @NotNull
    private Long siteId;
    
    @Schema(description = "팀 Id, null일 때는 lv3 유저 중에서만 스캔해서 status 업데이트 함")
    private Long teamId;
    
}
