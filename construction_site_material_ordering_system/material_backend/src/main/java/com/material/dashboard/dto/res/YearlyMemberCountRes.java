package com.material.dashboard.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class YearlyMemberCountRes {
    @Schema(description = "해당 년도")
    private int targetYear;
    @Schema(description = "해당 월")
    private int targetMonth;
    @Schema(description = "전체 회원 수")
    private Long totalMemberCount;
    @Schema(description = "활성 회원 수")
    private Long activeMemberCount;
}
