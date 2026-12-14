package com.ctl.progress.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 최근 수입 신고 판단 기준 — INV material_no ↔ 신고서 규격1 매칭 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkProgressRecentDeclarationMatchRes {

    @Schema(description = "판단 기간 시작일 (오늘-1년)")
    private LocalDate fromDate;

    @Schema(description = "판단 기간 종료일 (오늘)")
    private LocalDate toDate;

    @Schema(description = "INV material 라인 수")
    private int invoiceMaterialCount;

    @Schema(description = "규격1 매칭 성공 건수")
    private int matchedCount;

    @Schema(description = "라인별 매칭 결과")
    private List<Item> items;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Item {

        @Schema(description = "INV Line No")
        private String lineNo;

        @Schema(description = "INV material_no")
        private String materialNo;

        @Schema(description = "규격1 매칭 여부 (최근 1년 신고서)")
        private boolean matched;

        @Schema(description = "매칭된 신고서 규격1")
        private String matchedSpec1;

        @Schema(description = "매칭된 신고번호")
        private String declarationNo;

        @Schema(description = "매칭된 관리번호")
        private String managementNo;

        @Schema(description = "매칭된 수리일자 (approval_date)")
        private String approvalDate;

        @Schema(description = "매칭된 란번호2")
        private String declarationLineNo;

        @Schema(description = "매칭된 행번호")
        private String declarationRowNo;

        @Schema(description = "단가 비교 (INV unit_price vs 신고서 unit_price)")
        private InvDeclCompareRes.NumericCompare unitPrice;

        @Schema(description = "세번 비교 (파트마스터 HS CODE vs 신고서 hs_code, Part number = 규격1)")
        private RecentDeclarationHsCodeCompareRes hsCode;
    }
}
