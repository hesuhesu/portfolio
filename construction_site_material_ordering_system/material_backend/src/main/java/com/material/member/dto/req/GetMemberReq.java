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
public class GetMemberReq extends PaginationReq {

    @Schema(description = "현장 pk")
    @NotNull(message = "현장 ID는 필수입니다.")
    private Long siteId;

    @Schema(description = "팀 ID (선택)")
    private Long teamId;

    @Schema(description = "상태 (1 승인 / 2 임시 / 3 반려)")
    private String gubun = "";

    @Schema(description = "검색어 (이름, 전화번호 검색)")
    private String keyword = "";
}
