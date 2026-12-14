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
public class DeclDrCompareRes {

    @Schema(description = "비교 기준 Invoice No")
    private String invoiceNo;

    @Schema(description = "전체 완전 일치 여부 (비교 가능한 모든 필드 기준)")
    private boolean fullyMatched;

    @Schema(description = "신고서(spec) 라인 수")
    private int declarationLineCount;

    @Schema(description = "DR 라인 수")
    private int dailyReportLineCount;

    @Schema(description = "라인별 비교 결과 (materialNo = 신고서 spec_1)")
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

        @Schema(description = "매칭된 DR materialNo")
        private String matchedDrMaterialNo;

        @Schema(description = "매칭된 DR lineNo")
        private String matchedDrLineNo;

        @Schema(description = "라인 매칭 여부 (materialNo 기준)")
        private boolean lineMatched;

        @Schema(description = "수량 비교 (수량_1 vs qty)")
        private NumericCompare quantity;

        @Schema(description = "수량단위 비교 (수량단위_1 vs uom)")
        private TextCompare quantityUnit;

        @Schema(description = "원산지 비교 (origin_country_code vs coo)")
        private TextCompare origin;

        @Schema(description = "단가 비교")
        private NumericCompare unitPrice;

        @Schema(description = "금액 비교 (amount vs extended_price)")
        private NumericCompare amount;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class NumericCompare {

        @Schema(description = "신고서 값(원문)")
        private String declarationValue;

        @Schema(description = "DR 값(원문)")
        private String dailyReportValue;

        @Schema(description = "완전 일치 여부")
        private boolean exactMatched;

        @Schema(description = "차수(차이값) 절댓값: |신고서 - DR|")
        private String differenceAmount;

        @Schema(description = "차이율(%%) 절댓값: |신고서 - DR| / |DR| * 100")
        private String differencePercent;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class TextCompare {

        @Schema(description = "신고서 값")
        private String declarationValue;

        @Schema(description = "DR 값")
        private String dailyReportValue;

        @Schema(description = "완전 일치 여부 (trim, 대소문자 무시)")
        private boolean exactMatched;
    }
}
