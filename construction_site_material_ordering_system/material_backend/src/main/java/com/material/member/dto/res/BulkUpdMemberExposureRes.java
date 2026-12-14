package com.material.member.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class BulkUpdMemberExposureRes {
    @Schema(description = "권한이 변경된 멤버 수")
    private int updatedCount;
}
