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
public class InvPmHsCompareRes {

    @Schema(description = "비교 기준 Invoice No")
    private String invoiceNo;

    @Schema(description = "업체 PK")
    private Long companyId;

    @Schema(description = "전체 완전 일치 여부 (매칭된 모든 라인의 세번 일치)")
    private boolean fullyMatched;

    @Schema(description = "INV 라인 수")
    private int invoiceLineCount;

    @Schema(description = "파트마스터 매칭된 라인 수")
    private int partMasterMatchedCount;

    @Schema(description = "라인별 세번 비교 결과")
    private List<LineCompareItem> lines;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class LineCompareItem {

        @Schema(description = "INV Line No")
        private String lineNo;

        @Schema(description = "Material No")
        private String materialNo;

        @Schema(description = "매칭된 파트마스터 materialNumber")
        private String matchedPartMasterMaterialNumber;

        @Schema(description = "라인 매칭 여부 (materialNo 기준)")
        private boolean lineMatched;

        @Schema(description = "INV 세번 (invoice_ocr_material.hs_code)")
        private String invoiceHs;

        @Schema(description = "파트마스터 세번 (part_master.hs)")
        private String partMasterHs;

        @Schema(description = "세번 일치 여부 (trim, 대소문자 무시)")
        private boolean hsMatched;
    }
}
