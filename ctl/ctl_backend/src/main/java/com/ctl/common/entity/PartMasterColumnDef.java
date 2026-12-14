package com.ctl.common.entity;

import com.ctl.common.entity.enums.PartMasterColumnDataType;
import com.ctl.common.entity.global.BaseTime;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Schema(description = "파트마스터 종류별 컬럼 정의")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class PartMasterColumnDef extends BaseTime {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "파트마스터 외래키")
    private Long partMasterId;

    @Schema(description = "화면/엑셀 헤더")
    private String label;

    @Schema(description = "데이터 유형 (STRING, NUMBER)")
    private PartMasterColumnDataType dataType;
}
