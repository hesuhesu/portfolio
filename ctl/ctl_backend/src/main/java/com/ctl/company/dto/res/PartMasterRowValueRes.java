package com.ctl.company.dto.res;

import com.ctl.common.entity.enums.PartMasterColumnDataType;
import com.ctl.company.dto.res.PartMasterRowValueRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PartMasterRowValueRes {

    @Schema(description = "part_master_row PK (목록 일괄 조회 시에만 포함)")
    private Long partMasterRowId;

    @Schema(description = "part_master_column_def PK")
    private Long columnDefId;

    @Schema(description = "컬럼 라벨")
    private String label;

    @Schema(description = "데이터 유형")
    private PartMasterColumnDataType dataType;

    @Schema(description = "셀 값")
    private String value;
}
