package com.ctl.common.entity;

import com.ctl.common.entity.global.BaseTimeAudit;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Schema(description = "파트마스터 종류 (업체별)")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class PartMaster extends BaseTimeAudit {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "업체 외래키")
    private Long companyId;

    @Schema(description = "상태 (0: 미사용, 1: 사용)")
    private Character status;
}
