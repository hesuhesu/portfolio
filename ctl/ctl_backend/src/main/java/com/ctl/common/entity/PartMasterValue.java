package com.ctl.common.entity;

import com.ctl.common.entity.global.BaseTime;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Schema(description = "파트마스터 셀 값 (행 × 컬럼 1건)")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class PartMasterValue extends BaseTime {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "파트마스터 행 외래키")
    private Long partMasterRowId;

    @Schema(description = "컬럼 정의 외래키")
    private Long columnDefId;

    @Schema(description = "셀 값")
    private String value;
}
