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
public class InvDrCompareRes {

    @Schema(description = "비교 기준 Invoice No")
    private String invoiceNo;

    @Schema(description = "전체 완전 일치 여부 (비교 가능한 모든 필드 기준)")
    private boolean fullyMatched;

    @Schema(description = "INV 라인 수")
    private int invoiceLineCount;

    @Schema(description = "DR 라인 수")
    private int dailyReportLineCount;

    @Schema(description = "라인별 비교 결과")
    private List<LineCompareItem> lines;

    @Schema(description = "헤더 레벨 숫자 비교 (Invoice Total)")
    private NumericCompare invoiceTotal;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class LineCompareItem {

        @Schema(description = "INV ITEM No (= invoice_ocr_material.line_no)")
        private String lineNo;

        @Schema(description = "INV Material No")
        private String materialNo;

        @Schema(description = "매칭된 DR materialNo (라인 키 매칭 기준)")
        private String matchedDrMaterialNo;

        @Schema(description = "매칭된 DR lineNo")
        private String matchedDrLineNo;

        @Schema(description = "라인 매칭 여부 — Material No용 (invoiceNo+ITEM No ↔ deliveryNo+lineNo)")
        private boolean lineMatched;

        @Schema(description = "필드 매칭 여부 — 수량/단가/COO 등용 (invoiceNo+ITEM No+materialNo ↔ deliveryNo+lineNo+materialNo)")
        private boolean fieldLineMatched;

        @Schema(description = "Material No 비교 (라인 키 매칭 후 값 비교)")
        private TextCompare materialNoCompare;

        @Schema(description = "수량 비교 (quantity vs qty)")
        private NumericCompare quantity;

        @Schema(description = "수량단위 비교 (uom vs uom)")
        private TextCompare quantityUnit;

        @Schema(description = "원산지 비교 (coo vs coo)")
        private TextCompare origin;

        @Schema(description = "단가 비교")
        private NumericCompare unitPrice;

        @Schema(description = "라인 금액 비교")
        private NumericCompare extendedPrice;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class NumericCompare {

        @Schema(description = "INV 값(원문)")
        private String invoiceValue;

        @Schema(description = "DR 값(원문)")
        private String dailyReportValue;

        @Schema(description = "완전 일치 여부")
        private boolean exactMatched;

        @Schema(description = "차수(차이값) 절댓값: |INV - DR|")
        private String differenceAmount;

        @Schema(description = "차이율(%%) 절댓값: |INV - DR| / |DR| * 100")
        private String differencePercent;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class TextCompare {

        @Schema(description = "INV 값")
        private String invoiceValue;

        @Schema(description = "DR 값")
        private String dailyReportValue;

        @Schema(description = "완전 일치 여부 (trim, 대소문자 무시)")
        private boolean exactMatched;
    }
}
