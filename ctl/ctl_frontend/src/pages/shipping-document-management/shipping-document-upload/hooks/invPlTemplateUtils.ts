/**
 * @file INV+P/L 탭 — 템플릿 선택·OCR templateId 매핑
 * @description Invoice·P/L 템플릿 분리 선택, 파일 접미사별 OCR templateId 결정
 * @see useShippingDocumentInvPlTemplates.ts
 * @see ocrDocumentFileUtils.ts — _INV, _IP, _PL 접미사
 */
import {
  OcrDocumentSuffix,
  isInvoiceDocumentSuffix,
  resolveOcrDocumentSuffix,
} from '../../../../common/utils/ocrDocumentFileUtils';

/** Tab2 Invoice·P/L 템플릿 선택 상태 — API 변경 전까지 UI·OCR 매핑용 */
export type InvPlTemplateSelection = {
  invoiceTemplateId?: string;
  plTemplateId?: string;
};

/** Invoice·P/L 템플릿 id 정규화 — 빈 문자열은 미선택 */
export const normalizeInvPlTemplateSelection = (
  selection?: InvPlTemplateSelection,
): InvPlTemplateSelection => ({
  invoiceTemplateId: selection?.invoiceTemplateId?.trim() || undefined,
  plTemplateId: selection?.plTemplateId?.trim() || undefined,
});

/**
 * 파일 접미사별 OCR POST /api/ocr templateId
 * - _PL → plTemplateId
 * - _INV(Invoice 단독) · _IP(Invoice+P/L 합본) → invTemplateId (+ _IP 시 plTemplateId)
 */
export const resolveOcrTemplateIdForInvPlFile = (
  fileName: string | undefined,
  selection?: InvPlTemplateSelection,
): string | undefined => {
  const suffix = resolveOcrDocumentSuffix(fileName);
  const normalized = normalizeInvPlTemplateSelection(selection);

  if (suffix === 'PL') {
    return normalized.plTemplateId;
  }
  if (isInvoiceDocumentSuffix(suffix)) {
    return normalized.invoiceTemplateId;
  }
  return undefined;
};

/** _IP 복합 문서 — P/L 추출 폼 노출·편집 여부 (Invoice+P/L 양식 동시 표시) */
export const shouldShowIpCombinedPlExtract = (
  suffix: OcrDocumentSuffix | null,
): boolean => suffix === 'IP';
