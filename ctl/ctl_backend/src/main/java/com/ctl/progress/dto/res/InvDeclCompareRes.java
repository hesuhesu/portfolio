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
public class InvDeclCompareRes {

    @Schema(description = "비교 기준 Invoice No")
    private String invoiceNo;

    @Schema(description = "전체 완전 일치 여부 (비교 가능한 모든 필드 기준)")
    private boolean fullyMatched;

    @Schema(description = "INV 라인 수")
    private int invoiceLineCount;

    @Schema(description = "신고서(spec) 라인 수")
    private int declarationLineCount;

    @Schema(description = "라인별 비교 결과 (materialNo = INV material_no ↔ 신고서 spec_1)")
    private List<LineCompareItem> lines;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class LineCompareItem {

        @Schema(description = "INV Line No")
        private String lineNo;

        @Schema(description = "Material No (INV material_no)")
        private String materialNo;

        @Schema(description = "매칭된 신고서 관리번호")
        private String matchedDeclarationManagementNo;

        @Schema(description = "매칭된 신고서 란번호2")
        private String matchedDeclarationLineNo;

        @Schema(description = "매칭된 신고서 행번호")
        private String matchedDeclarationRowNo;

        @Schema(description = "라인 매칭 여부 (materialNo 기준)")
        private boolean lineMatched;

        @Schema(description = "수량 비교 (quantity vs 수량_1)")
        private NumericCompare quantity;

        @Schema(description = "수량단위 비교 (uom vs 수량단위_1)")
        private TextCompare quantityUnit;

        @Schema(description = "원산지 비교 (coo vs origin_country_code)")
        private TextCompare origin;

        @Schema(description = "단가 비교")
        private NumericCompare unitPrice;

        @Schema(description = "금액 비교 (extended_price vs amount)")
        private NumericCompare amount;

        @Schema(description = "세번 비교 (hs_code vs hs_code)")
        private TextCompare hsCode;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class NumericCompare {

        @Schema(description = "INV 값(원문)")
        private String invoiceValue;

        @Schema(description = "신고서 값(원문)")
        private String declarationValue;

        @Schema(description = "완전 일치 여부")
        private boolean exactMatched;

        @Schema(description = "차수(차이값) 절댓값: |INV - 신고서|")
        private String differenceAmount;

        @Schema(description = "차이율(%%) 절댓값: |INV - 신고서| / |신고서| * 100")
        private String differencePercent;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class TextCompare {

        @Schema(description = "INV 값")
        private String invoiceValue;

        @Schema(description = "신고서 값")
        private String declarationValue;

        @Schema(description = "완전 일치 여부 (trim, 대소문자 무시)")
        private boolean exactMatched;
    }
}
