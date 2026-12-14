package com.ctl.progress.comparison.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 원본 데이터 비교 한 행 (도메인) */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ComparisonRow {

    private String fieldKey;
    private String fieldLabel;
    private boolean matched;
    private String leftValue;
    private String rightValue;
    private String rightSourceLabel;
    private String rightFieldLabel;
    private String masterFieldLabel;
    private String masterValue;
    private PartMasterRegistrationStatus masterStatus;
}
