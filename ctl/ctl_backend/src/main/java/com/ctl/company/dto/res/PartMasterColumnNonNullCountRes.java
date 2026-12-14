package com.ctl.company.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PartMasterColumnNonNullCountRes {

    @Schema(description = "컬럼 정의 PK")
    private Long columnDefId;

    @Schema(description = "컬럼 라벨")
    private String label;

    @Schema(description = "null이 아닌 값 개수 (공백만 있는 값 포함)")
    private int nonNullCount;
}
