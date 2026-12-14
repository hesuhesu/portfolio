package com.material.team.dto.req;

import com.material.common.PaginationReq;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetTeamReq extends PaginationReq {

    @Schema(description = "소속 현장 ID")
    private Long siteId;

    @Schema(description = "상태 (0 전체, 1 활성, 2 비활성)")
    private String gubun = "";

    @Schema(description = "검색어 (팀명)")
    private String keyword = "";
}
