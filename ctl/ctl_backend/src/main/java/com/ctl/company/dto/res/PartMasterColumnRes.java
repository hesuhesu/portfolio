package com.ctl.company.dto.res;

import com.ctl.common.entity.enums.PartMasterColumnDataType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PartMasterColumnRes {

    @Schema(description = "컬럼 정의 PK (part_master_column_def.id)")
    private Long id;

    @Schema(description = "파트마스터 PK")
    private Long partMasterId;

    @Schema(description = "화면/엑셀 헤더")
    private String label;

    @Schema(description = "데이터 유형")
    private PartMasterColumnDataType dataType;

    @Schema(description = "등록 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;
}
