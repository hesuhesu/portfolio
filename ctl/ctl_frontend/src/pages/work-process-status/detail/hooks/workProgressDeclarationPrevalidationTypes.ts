/**
 * @file 신고서 사전검증 — API 타입 별칭·표시 변환
 * @description GET /api/progress/{id}/detail → declarationPrevalidation
 * @apis COMPLETE/AUTO 업로드 매칭 시에만 존재, 없으면 null → 탭 미표시
 * @see CompareOriginData.tsx — 신고서 사전검증 탭
 */
import {
  GetProgressIdDetailFormDeclarationPrevalidation,
  GetProgressIdDetailFormDeclarationPrevalidationField,
  GetProgressIdDetailFormDeclarationPrevalidationLine,
} from '../../../../interfaces/업무진행현황';
import { WorkProgressOriginDataComparisonItem } from './workProgressOriginDataTypes';

export type WorkProgressDeclarationPrevalidation =
  GetProgressIdDetailFormDeclarationPrevalidation;

export type WorkProgressDeclarationPrevalidationField =
  GetProgressIdDetailFormDeclarationPrevalidationField;

export type WorkProgressDeclarationPrevalidationLine =
  GetProgressIdDetailFormDeclarationPrevalidationLine;

/** 사전검증 필드 → 공통 비교 행 (기준값 ↔ 신고서) */
export const toPrevalidationComparisonItems = (
  fields?: WorkProgressDeclarationPrevalidationField[],
): WorkProgressOriginDataComparisonItem[] =>
  (fields ?? []).map((field) => ({
    fieldKey: field.fieldKey,
    fieldLabel: field.fieldLabel,
    matched: field.matched,
    leftValue: field.leftValue,
    rightValue: field.rightValue,
  }));

/** 란 그룹 제목 */
export const getPrevalidationLineLabel = (
  line: WorkProgressDeclarationPrevalidationLine,
  index: number,
) => {
  const lineNo = line.lineNo?.trim();
  return lineNo ? `란 ${lineNo}` : `란 ${index + 1}`;
};

/** 행 그룹 제목 */
export const getPrevalidationRowLabel = (rowNo: string | undefined, index: number) => {
  const trimmed = rowNo?.trim();
  return trimmed ? `행 ${trimmed}` : `행 ${index + 1}`;
};
