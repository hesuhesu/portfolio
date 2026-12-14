package com.ctl.progress.dto.res;

import com.ctl.declaration.prevalidation.dto.DeclarationPrevalidationRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 업무 진행 현황 상세 — 요약·Rule 판정·원본 데이터 비교 통합 응답 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkProgressDetailRes {

    @Schema(description = "상단 요약 정보")
    private WorkProgressDetailInfoRes info;

    @Schema(description = "Rule별 판정 결과")
    private WorkProgressRuleDecisionRes ruleDecisions;

    @Schema(description = "원본 데이터 비교")
    private WorkProgressOriginDataComparisonRes originDataComparisons;

    @Schema(description = "최근 수입 신고 판단 기준 (오늘-1년 규격1 ↔ INV material_no 매칭)")
    private WorkProgressRecentDeclarationMatchRes recentDeclarationMatches;

    @Schema(description = "신고서 사전검증 (COMPLETE/AUTO 업로드 매칭 시). 없으면 null")
    private DeclarationPrevalidationRes declarationPrevalidation;
}
