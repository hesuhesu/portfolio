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
public class DeclPmHsCompareRes {

    @Schema(description = "비교 기준 Invoice No")
    private String invoiceNo;

    @Schema(description = "업체 PK")
    private Long companyId;

    @Schema(description = "전체 완전 일치 여부 (매칭된 모든 라인의 세번 일치)")
    private boolean fullyMatched;

    @Schema(description = "신고서(spec) 라인 수")
    private int declarationLineCount;

    @Schema(description = "파트마스터 매칭된 라인 수")
    private int partMasterMatchedCount;

    @Schema(description = "라인별 세번 비교 결과")
    private List<LineCompareItem> lines;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class LineCompareItem {

        @Schema(description = "신고서 관리번호")
        private String managementNo;

        @Schema(description = "신고서 란번호2")
        private String lineNo;

        @Schema(description = "신고서 행번호")
        private String rowNo;

        @Schema(description = "Material No (신고서 규격1)")
        private String materialNo;

        @Schema(description = "매칭된 파트마스터 Part number")
        private String matchedPartMasterMaterialNumber;

        @Schema(description = "라인 매칭 여부 (규격1 ↔ Part number)")
        private boolean lineMatched;

        @Schema(description = "신고서 세번 (import_declaration_line.hs_code)")
        private String declarationHs;

        @Schema(description = "파트마스터 세번 (label='HS CODE')")
        private String partMasterHs;

        @Schema(description = "세번 일치 여부 (trim 후 완전 일치)")
        private boolean hsMatched;
    }
}
