/**
 * @file Invoice OCR draft — 헤더·lines 편집 유틸
 * @description commit 31607a5 — invoiceNo별 그룹 + lines[] 구조
 * @see Tab2.tsx · ocrDocumentFileUtils.ts
 */
import type {
  PostOcrFormResultsInvoiceOcr,
  PostOcrFormResultsInvoiceOcrLines,
} from '../../../../interfaces/OCR';
import type { OcrExtractDraft } from '../types/ocrExtractDraft';

/** 빈 품목 라인 스캐폴드 */
export const createEmptyInvoiceLine = (): PostOcrFormResultsInvoiceOcrLines => ({
  materialNo: '',
  quantity: '',
  uom: '',
  coo: '',
  unitPrice: '',
  extendedPrice: '',
  hsCode: '',
  lineNo: '',
});

/** 빈 Invoice 그룹 스캐폴드 */
export const createEmptyInvoiceGroup = (): PostOcrFormResultsInvoiceOcr => ({
  invoiceNo: '',
  invoiceTotal: '',
  exporter: '',
  consignee: '',
  lines: [createEmptyInvoiceLine()],
});

/** Invoice 그룹 1건 — lines 정규화 */
const normalizeInvoiceGroup = (
  group: PostOcrFormResultsInvoiceOcr,
): PostOcrFormResultsInvoiceOcr => ({
  ...group,
  // lines가 []이면 빈 목록 유지 — 사용자가 품목 전부 삭제한 경우
  lines:
    group.lines != null
      ? group.lines.map((line) => ({ ...line }))
      : [createEmptyInvoiceLine()],
});

/** OCR draft의 Invoice 그룹 전체 — 한 파일 다중 송장 대응 */
export const getInvoiceDisplayGroups = (
  draft?: OcrExtractDraft,
): PostOcrFormResultsInvoiceOcr[] => {
  const groups = draft?.invoice;
  if (!groups?.length) return [createEmptyInvoiceGroup()];
  return groups.map(normalizeInvoiceGroup);
};

/** draft 첫 Invoice 그룹 — Tab2 등 단일 그룹 UI 호환 */
export const getPrimaryInvoiceGroup = (
  draft?: OcrExtractDraft,
): PostOcrFormResultsInvoiceOcr => getInvoiceDisplayGroups(draft)[0];

/** Invoice 헤더 필드명 */
export type InvoiceHeaderField =
  | 'invoiceNo'
  | 'invoiceTotal'
  | 'exporter'
  | 'consignee';

/** Invoice 라인 필드명 */
export type InvoiceLineField = keyof PostOcrFormResultsInvoiceOcrLines;

/** 헤더 필드 갱신 후 invoice 배열 반환 */
export const patchInvoiceHeaderField = (
  draft: OcrExtractDraft | undefined,
  groupIndex: number,
  field: InvoiceHeaderField,
  value: string,
): PostOcrFormResultsInvoiceOcr[] => {
  const groups = [...(draft?.invoice ?? [])];
  const current = { ...(groups[groupIndex] ?? createEmptyInvoiceGroup()) };
  current[field] = value;
  groups[groupIndex] = current;
  return groups;
};

/** lines 필드 갱신 후 invoice 배열 반환 */
export const patchInvoiceLineField = (
  draft: OcrExtractDraft | undefined,
  groupIndex: number,
  lineIndex: number,
  field: InvoiceLineField,
  value: string,
): PostOcrFormResultsInvoiceOcr[] => {
  const groups = [...(draft?.invoice ?? [])];
  const current = { ...(groups[groupIndex] ?? createEmptyInvoiceGroup()) };
  const lines = [...(current.lines ?? [createEmptyInvoiceLine()])];
  const line = { ...(lines[lineIndex] ?? createEmptyInvoiceLine()) };
  line[field] = value;
  lines[lineIndex] = line;
  current.lines = lines;
  groups[groupIndex] = current;
  return groups;
};

/** 품목 라인 추가 — 그룹 없으면 스캐폴드 생성 후 빈 라인 append */
export const addInvoiceLine = (
  draft: OcrExtractDraft | undefined,
  groupIndex: number,
): PostOcrFormResultsInvoiceOcr[] => {
  const groups = draft?.invoice?.length
    ? [...draft.invoice]
    : [createEmptyInvoiceGroup()];
  const current = { ...(groups[groupIndex] ?? createEmptyInvoiceGroup()) };
  const lines = [
    ...(current.lines ?? [createEmptyInvoiceLine()]),
    {
      ...createEmptyInvoiceLine(),
      // 수동 추가 시 구분용 기본 Line No. — 사용자가 수정 가능
      lineNo: `Line No. ${(current.lines?.length ?? 0) + 1}`,
    },
  ];
  current.lines = lines;
  groups[groupIndex] = current;
  return groups;
};

/** 품목 라인 삭제 — 0건까지 허용 */
export const removeInvoiceLine = (
  draft: OcrExtractDraft | undefined,
  groupIndex: number,
  lineIndex: number,
): PostOcrFormResultsInvoiceOcr[] => {
  const groups = draft?.invoice?.length
    ? [...draft.invoice]
    : [createEmptyInvoiceGroup()];
  const current = { ...(groups[groupIndex] ?? createEmptyInvoiceGroup()) };
  const lines = [...(current.lines ?? [])];
  if (lineIndex < 0 || lineIndex >= lines.length) return groups;

  lines.splice(lineIndex, 1);
  current.lines = lines;
  groups[groupIndex] = current;
  return groups;
};

/** Invoice 그룹(송장) 추가 — 빈 그룹 append */
export const addInvoiceGroup = (
  draft: OcrExtractDraft | undefined,
): PostOcrFormResultsInvoiceOcr[] => {
  const groups = draft?.invoice?.length
    ? [...draft.invoice]
    : [];
  groups.push(createEmptyInvoiceGroup());
  return groups;
};

/** Invoice 그룹(송장) 삭제 — 최소 1건 유지 */
export const removeInvoiceGroup = (
  draft: OcrExtractDraft | undefined,
  groupIndex: number,
): PostOcrFormResultsInvoiceOcr[] => {
  const groups = draft?.invoice?.length
    ? [...draft.invoice]
    : [createEmptyInvoiceGroup()];
  if (groups.length <= 1) return groups;
  if (groupIndex < 0 || groupIndex >= groups.length) return groups;

  groups.splice(groupIndex, 1);
  return groups;
};
