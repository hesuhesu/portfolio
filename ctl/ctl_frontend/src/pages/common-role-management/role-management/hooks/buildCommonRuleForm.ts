/**
 * @file 공통룰 상세 → 등록/수정 폼 변환
 */

import {
  GetRulesFormContents,
  PostRulesApiForm,
  PutRulesApiForm,
} from '../../../../interfaces/공통룰관리';

/** 목록/상세 행 → PUT /api/rules body */
export const buildPutRulesFormFromDetail = (
  detail: GetRulesFormContents,
): PutRulesApiForm => ({
  id: String(detail.id ?? ''),
  ruleId: detail.ruleId ?? '',
  condition: detail.condition ?? '',
  riskScore: detail.riskScore != null ? String(detail.riskScore) : '',
  weight: detail.weight != null ? String(detail.weight) : '',
  detail: detail.detail ?? '',
  purpose: detail.purpose ?? '',
});

/** 상세 행 → 수정 폼 초기값 (PUT과 동일 구조) */
export const buildPutRulesFormDefaults = buildPutRulesFormFromDetail;

/** 빈 등록 폼 기본값 re-export */
export { defaultPostRulesApiForm as defaultCommonRuleRegisterForm } from '../../../../interfaces/공통룰관리';

export type { PostRulesApiForm as CommonRuleRegisterForm } from '../../../../interfaces/공통룰관리';
