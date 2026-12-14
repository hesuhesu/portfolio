/**
 * @file OCR 추출 draft 편집용 타입
 * @description POST /api/ocr/upload ocrResults와 동일 — BL·P/L·Invoice 모두 배열
 */
import type {
  PostOcrFormResultsBillOfLandingOcr,
  PostOcrFormResultsInvoiceOcr,
  PostOcrFormResultsPackingListOcr,
} from '../../../../interfaces/OCR';

export type OcrExtractDraft = {
  billOfLanding?: PostOcrFormResultsBillOfLandingOcr[];
  invoice?: PostOcrFormResultsInvoiceOcr[];
  packingList?: PostOcrFormResultsPackingListOcr[];
};
