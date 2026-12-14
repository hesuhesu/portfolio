/**
 * @file 업무 진행 현황 — Rule 점수·가중 합산 (프론트 계산)
 * @description 이탈(OUT_OF_RANGE) Rule 기준 Risk Score 합·가중 합산
 * @see approvalProcessingDisplay.ts — 승인 문서 상세와 동일 산식
 */
import { GetProgressIdDetailFormRuleDecisionsItems } from '../../../../interfaces/업무진행현황';
import {
  ApprovalWeightedSumLine,
  calcApprovalRuleScores,
  formatApprovalWeightedSumDisplay,
} from '../../../approval-management/approval-processing/main/hooks/approvalProcessingDisplay';

export { formatApprovalWeightedSumDisplay };
export type { ApprovalWeightedSumLine };

/** 이탈 Rule만 점수 합산 대상 — 승인 상세 outOfRangeRules와 동일 기준 */
const toOutOfRangeScoreItems = (
  items?: GetProgressIdDetailFormRuleDecisionsItems[],
) =>
  (items ?? [])
    .filter((item) => item.decision === 'OUT_OF_RANGE')
    .map((item) => ({
      rule: {
        ruleId: item.ruleId,
        riskScore: item.riskScore,
        weight: item.weight,
      },
    }));

/** Rule 판정 목록 → Risk Score·가중 합산 (프론트 계산) */
export const calcWorkProgressRuleScores = (
  items?: GetProgressIdDetailFormRuleDecisionsItems[],
) => calcApprovalRuleScores(toOutOfRangeScoreItems(items));
