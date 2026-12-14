package com.ctl.progress.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkProgressInvDrMaterialLineComparisonRes {

    @Schema(description = "라인 번호 (invoice_ocr_material.line_no)")
    private String lineNo;

    @Schema(description = "품번 (invoice_ocr_material.material_no)")
    private String materialNo;

    @Schema(description = "라인 필드별 비교 결과")
    private List<WorkProgressOriginDataComparisonItemRes> items;
}
