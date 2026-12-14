package com.ctl.common.entity;

import com.ctl.common.entity.global.BaseTimeAudit;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Schema(description = "파트마스터 데이터 행 (엑셀 1행 = 1 row)")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class PartMasterRow extends BaseTimeAudit {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "파트마스터 외래키")
    private Long partMasterId;
}
