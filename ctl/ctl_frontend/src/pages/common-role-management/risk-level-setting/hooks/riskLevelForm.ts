/**
 * @file 위험도 등급 설정 — API ↔ 폼 매핑
 * @see business-management/.../RiskLevelPanel.tsx
 */

import { GetRulesDangerDegreesForm } from '../../../../interfaces/공통룰관리';

export const DEGREE_META = [
  { degree: 'D0', cardClass: 'green', title: '특이사항 없음' },
  { degree: 'D1', cardClass: 'blue', title: 'User 검토' },
  { degree: 'D2', cardClass: 'orange', title: '팀장 승인' },
  { degree: 'D3', cardClass: 'red', title: '관리자 승인' },
] as const;

export type RiskLevelSettingForm = {
  d0ScoreMax: string;
  d0Weight: string;
  d1ScoreMax: string;
  d1Weight: string;
  d2ScoreMax: string;
  d2Weight: string;
  d3ScoreMax: string;
  d3Weight: string;
};

export const defaultRiskLevelSettingForm: RiskLevelSettingForm = {
  d0ScoreMax: '',
  d0Weight: '',
  d1ScoreMax: '',
  d1Weight: '',
  d2ScoreMax: '',
  d2Weight: '',
  d3ScoreMax: '',
  d3Weight: '',
};

const degreeToFormKeys: Record<
  string,
  { score: keyof RiskLevelSettingForm; weight: keyof RiskLevelSettingForm }
> = {
  D0: { score: 'd0ScoreMax', weight: 'd0Weight' },
  D1: { score: 'd1ScoreMax', weight: 'd1Weight' },
  D2: { score: 'd2ScoreMax', weight: 'd2Weight' },
  D3: { score: 'd3ScoreMax', weight: 'd3Weight' },
};

/** GET /api/rules/danger-degrees → react-hook-form 초기값 */
export const mapDangerDegreesToForm = (
  items: GetRulesDangerDegreesForm[] | undefined,
): RiskLevelSettingForm => {
  const form = { ...defaultRiskLevelSettingForm };
  const list = Array.isArray(items) ? items : items ? [items] : [];

  list.forEach((item) => {
    const degree = item.degree ?? '';
    const keys = degreeToFormKeys[degree];
    if (!keys) return;
    form[keys.score] =
      item.scoreBoundary != null ? String(item.scoreBoundary) : '';
    form[keys.weight] =
      item.weightBoundary != null ? String(item.weightBoundary) : '';
  });

  return form;
};

/** 폼 → PUT /api/rules/danger-degrees body.items */
export const mapFormToDangerDegreesItems = (form: RiskLevelSettingForm) =>
  DEGREE_META.map(({ degree }) => {
    const keys = degreeToFormKeys[degree];
    return {
      degree,
      scoreBoundary: form[keys.score],
      weightBoundary: form[keys.weight],
    };
  });

export const getDegreeFormKeys = (degree: string) => degreeToFormKeys[degree];
