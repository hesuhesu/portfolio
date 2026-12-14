package com.ctl.progress.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** INV ↔ DR 비교 — invoice_ocr 헤더 + invoice_ocr_material 라인 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkProgressInvDrComparisonRes {

    @Schema(description = "invoice_ocr 헤더 비교 (Invoice No., Invoice Total 등)")
    private List<WorkProgressOriginDataComparisonItemRes> headerItems;

    @Schema(description = "invoice_ocr_material 라인별 비교")
    private List<WorkProgressInvDrMaterialLineComparisonRes> materialLines;
}
