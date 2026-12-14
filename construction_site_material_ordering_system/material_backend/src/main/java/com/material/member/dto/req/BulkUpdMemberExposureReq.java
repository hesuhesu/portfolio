package com.material.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class BulkUpdMemberExposureReq {
    @NotNull
    @Min(1)
    @Schema(description = "현장 pk")
    private Long siteId;

    @NotNull
    @Pattern(regexp = "^[45]$", message = "role은 4 또는 5만 가능합니다.")
    @Schema(description = "일괄 적용 대상 권한 (4: 일반관리자, 5: 팀원)")
    private String role;

    @NotNull
    @Schema(description = "단가·금액 조회")
    private Boolean canViewPrice;
}
