package com.ctl.progress.comparison.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 업무 진행 현황 건 — 원본 비교 조회 앵커 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProgressCase {

    private Long id;
    private String invoiceNo;
    private String billOfLandingNumber;
    private Long companyId;
}
