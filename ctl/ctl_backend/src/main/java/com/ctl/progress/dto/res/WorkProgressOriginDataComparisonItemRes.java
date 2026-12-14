package com.ctl.progress.dto.res;

import com.ctl.progress.comparison.domain.PartMasterRegistrationStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkProgressOriginDataComparisonItemRes {

    @Schema(description = "필드 식별자")
    private String fieldKey;

    @Schema(description = "항목 표시명")
    private String fieldLabel;

    @Schema(description = "일치 여부")
    private Boolean matched;

    @Schema(description = "좌측 값 (INV OCR, B/L OCR 등)")
    private String leftValue;

    @Schema(description = "우측 값 (DR, P/L 합산 등)")
    private String rightValue;

    @Schema(description = "우측 출처 라벨 (INV_DR: Daily Report)")
    private String rightSourceLabel;

    @Schema(description = "우측 항목 라벨 (BL_PL, PART)")
    private String rightFieldLabel;

    @Schema(description = "Part — 현재 데이터 (leftValue와 동일 용도)")
    private String currentValue;

    @Schema(description = "Part — Master 항목 라벨")
    private String masterFieldLabel;

    @Schema(description = "Part — Master 값")
    private String masterValue;

    @Schema(description = "Part — Master 등록 상태")
    private PartMasterRegistrationStatus masterStatus;
}
