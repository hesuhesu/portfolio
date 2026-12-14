package com.material.member.dto.req;

import com.material.common.PaginationReq;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetMemberDetailReq {

    @Schema(description = "현장 pk")
    @NotNull(message = "현장 ID는 필수입니다.")
    private Long siteId;
    
    @Schema(description = "팀 pk")
    private Long teamId;
}
