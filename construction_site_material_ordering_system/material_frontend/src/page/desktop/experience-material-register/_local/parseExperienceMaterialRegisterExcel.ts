import * as XLSX from 'xlsx';
import type { GetMaterialForm } from '../../../../interface/material';
import {
  buildCategoryNormKey,
  listExperienceMaterialsForSearch,
} from './materialRegisterExperienceStore';

/**
 * 운영 업로드 양식 열 순서 (MaterialFileUploadService 와 동일).
 * 목록 다운로드와 달리 지급수량·수정자·수정일시는 없음.
 */
export const MATERIAL_REGISTER_UPLOAD_EXCEL_KEYS = [
  'typeName',
  'supplyName',
  'category1',
  'category2',
  'category3',
  'productName',
  'spec',
  'specDetail1',
  'specDetail2',
  'specDetail3',
  'size',
  'unit',
  'initialQty',
  'unitPrice',
  'vendors',
] as const satisfies ReadonlyArray<keyof GetMaterialForm>;

/** @deprecated 업로드 파싱은 MATERIAL_REGISTER_UPLOAD_EXCEL_KEYS 사용 */
export const MATERIAL_REGISTER_EXCEL_KEYS = MATERIAL_REGISTER_UPLOAD_EXCEL_KEYS;

function normalizeLabel(s: string) {
  return s.replace(/\u00a0/g, ' ').trim();
}

function normalizeHeaderCell(h: unknown) {
  return normalizeLabel(String(h ?? ''));
}

function isBlankCell(v: unknown): boolean {
  if (v == null) return true;
  if (typeof v === 'string') return normalizeLabel(v) === '';
  return false;
}

function parseIntCell(v: unknown): number {
  if (v == null || v === '') return 0;
  if (typeof v === 'number' && !Number.isNaN(v)) return Math.trunc(v);
  const s = String(v).replace(/,/g, '').trim();
  if (s === '') return 0;
  const n = Number(s);
  return Number.isFinite(n) ? Math.trunc(n) : 0;
}

function rowIsEmpty(raw: unknown[]): boolean {
  return raw.every((c) => isBlankCell(c));
}

function getColOffsetFromHeader(headers: unknown[]): number {
  const h0 = normalizeHeaderCell(headers[0]);
  if (/^no\.?$/i.test(h0)) return 1;
  return 0;
}

export type ExperienceMaterialExcelParseRow = {
  sheetRow1Based: number;
  /** 원본 행 (결과 엑셀 재구성용) */
  raw: unknown[];
  success: boolean;
  failReason: string;
  /** 카테고리1·2·3 일치로 기존 품목을 수정하는 경우 */
  isUpdate?: boolean;
  payload?: {
    typeName: string;
    supplyName: string;
    category1: string;
    category2: string;
    category3: string;
    productName: string;
    spec: string;
    specDetail1: string;
    specDetail2: string;
    specDetail3: string;
    size: string;
    unit: string;
    initialQty: number;
    totalQty: number;
    unitPrice: number;
    vendors: string;
  };
};

export type ExperienceMaterialExcelParseResult = {
  headerRow: unknown[];
  colOffset: number;
  rows: ExperienceMaterialExcelParseRow[];
  errorMessage?: string;
};

function str(v: unknown) {
  if (v == null) return '';
  if (typeof v === 'number') return String(v);
  return normalizeLabel(String(v));
}

/**
 * 첫 행은 헤더(No. 선택), 데이터는 그 다음 행부터.
 * 품명 없으면 해당 행만 실패(사유: '품명'열에 데이터가 없습니다.) — 운영 업로드와 동일 플로우.
 * 그 외 필수: 자재구분, 지급구분, 카테고리1, 단위
 */
export function parseExperienceMaterialRegisterExcel(
  data: ArrayBuffer,
  siteId: number,
): ExperienceMaterialExcelParseResult {
  let workbook: XLSX.WorkBook;
  try {
    // 양식 파일에 '샘플' 시트(수백 행)가 있어도 업로드용 첫 시트만 파싱
    // .xlsx / .xls / .xlsb 모두 SheetJS CE 읽기 지원
    workbook = XLSX.read(data, { type: 'array', sheets: 0 });
  } catch {
    return { headerRow: [], colOffset: 0, rows: [], errorMessage: '엑셀 파일을 읽을 수 없습니다.' };
  }

  const sheetName =
    workbook.SheetNames.find((name) => workbook.Sheets[name]) ??
    workbook.SheetNames[0];
  const sheet = sheetName ? workbook.Sheets[sheetName] : undefined;
  if (!sheet) {
    return { headerRow: [], colOffset: 0, rows: [], errorMessage: '시트가 없습니다.' };
  }

  const aoa = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
    header: 1,
    defval: '',
    blankrows: false,
  }) as unknown[][];

  if (!aoa?.length || aoa.length < 2) {
    return {
      headerRow: [],
      colOffset: 0,
      rows: [],
      errorMessage: '헤더와 데이터 행이 필요합니다.',
    };
  }

  const headerRow = (aoa[0] ?? []).map((c) => c);
  const colOffset = getColOffsetFromHeader(headerRow);

  const existing = listExperienceMaterialsForSearch(siteId);
  const existingByNormKey = new Map(
    existing.map((m) => [
      buildCategoryNormKey(siteId, m.category1, m.category2, m.category3),
      m,
    ]),
  );

  const normKeysInFile = new Set<string>();
  const rows: ExperienceMaterialExcelParseRow[] = [];

  for (let i = 1; i < aoa.length; i++) {
    const raw = [...(aoa[i] ?? [])];
    while (raw.length < colOffset + MATERIAL_REGISTER_UPLOAD_EXCEL_KEYS.length) {
      raw.push('');
    }
    if (rowIsEmpty(raw.slice(colOffset))) continue;

    const record: Partial<Record<keyof GetMaterialForm, unknown>> = {};
    for (let k = 0; k < MATERIAL_REGISTER_UPLOAD_EXCEL_KEYS.length; k++) {
      const key = MATERIAL_REGISTER_UPLOAD_EXCEL_KEYS[k];
      record[key] = raw[colOffset + k];
    }

    const typeName = str(record.typeName);
    const supplyName = str(record.supplyName);
    const category1 = str(record.category1);
    const category2 = str(record.category2);
    const category3 = str(record.category3);
    const productName = str(record.productName);
    const unit = str(record.unit);

    const sheetRow1Based = i + 1;

    // 운영 MaterialFileUploadService 와 동일 — 품명 없으면 해당 행만 실패, 나머지 행은 계속 처리
    if (!productName) {
      rows.push({
        sheetRow1Based,
        raw,
        success: false,
        failReason: "'품명'열에 데이터가 없습니다.",
      });
      continue;
    }

    const reqMissing: string[] = [];
    if (!typeName) reqMissing.push('자재구분');
    if (!supplyName) reqMissing.push('지급구분');
    if (!category1) reqMissing.push('카테고리1');
    if (!unit) reqMissing.push('단위');

    if (reqMissing.length > 0) {
      rows.push({
        sheetRow1Based,
        raw,
        success: false,
        failReason: `필수값 누락: ${reqMissing.join(', ')}`,
      });
      continue;
    }

    const normKey = buildCategoryNormKey(siteId, category1, category2, category3);
    if (normKeysInFile.has(normKey)) {
      rows.push({
        sheetRow1Based,
        raw,
        success: false,
        failReason: '엑셀 파일 내 카테고리1·2·3 중복',
      });
      continue;
    }

    normKeysInFile.add(normKey);

    // 업로드 양식에는 지급수량 열 없음 → 신규 등록 시 초기수량과 동일
    const initialQty = parseIntCell(record.initialQty);
    const totalQty = initialQty;

    const isUpdate = existingByNormKey.has(normKey);

    rows.push({
      sheetRow1Based,
      raw,
      success: true,
      failReason: '',
      isUpdate,
      payload: {
        typeName,
        supplyName,
        category1,
        category2,
        category3,
        productName,
        spec: str(record.spec),
        specDetail1: str(record.specDetail1),
        specDetail2: str(record.specDetail2),
        specDetail3: str(record.specDetail3),
        size: str(record.size),
        unit,
        initialQty,
        totalQty,
        unitPrice: parseIntCell(record.unitPrice),
        vendors: str(record.vendors),
      },
    });
  }

  return { headerRow, colOffset, rows };
}

/** 운영 MaterialFileDownloadService.exportExcelUploadResult 헤더와 동일 */
const UPLOAD_RESULT_HEADERS = [
  '결과',
  '자재구분',
  '지급구분',
  '카테고리1 First',
  '카테고리2 Second',
  '카테고리3 Third',
  '품명',
  '재질, 규격',
  '스펙1',
  '스펙2',
  '스펙3',
  '사이즈',
  '단위',
  '초기수량',
  '단가',
  '거래처',
  '실패사유',
] as const;

/** 운영 ExcelWriter.formatNumber (#,###) 와 동일 */
function formatUnitPrice(n: number | null | undefined): string {
  if (n == null || Number.isNaN(n)) return '';
  return Math.trunc(n).toLocaleString('en-US');
}

/**
 * 운영 업로드 결과 엑셀과 동일 형식.
 * @see MaterialFileDownloadService#exportExcelUploadResult
 * @see MaterialDataController — filename 자재목록_업로드결과.xlsx
 */
export function downloadExperienceMaterialUploadResultXlsx(
  outcomes: ExperienceMaterialExcelParseRow[],
  colOffset = 0,
) {
  const successCount = outcomes.filter((o) => o.success).length;
  const failCount = outcomes.length - successCount;

  const aoa: (string | number)[][] = [
    [`업로드 결과지 (성공 ${successCount}건, 실패 ${failCount}건)`],
    [...UPLOAD_RESULT_HEADERS],
  ];

  for (const o of outcomes) {
    const cells = resolveUploadResultCells(o, colOffset);
    const resultLabel = o.success
      ? o.isUpdate
        ? '성공(수정)'
        : '성공(등록)'
      : '실패';

    aoa.push([
      resultLabel,
      cells.typeName,
      cells.supplyName,
      cells.category1,
      cells.category2,
      cells.category3,
      cells.productName,
      cells.spec,
      cells.specDetail1,
      cells.specDetail2,
      cells.specDetail3,
      cells.size,
      cells.unit,
      cells.initialQty === '' ? '' : String(cells.initialQty),
      cells.unitPrice === '' ? '' : formatUnitPrice(Number(cells.unitPrice)),
      cells.vendors,
      o.success ? '' : o.failReason,
    ]);
  }

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, '자재 DATA 업로드 결과');

  // writeFile 대신 Blob 다운로드 — 일부 환경에서 동기 writeFile + 대량 리렌더가 겹치면 UI가 멈춤
  const out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([new Uint8Array(out)], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '자재목록_업로드결과.xlsx';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function resolveUploadResultCells(
  o: ExperienceMaterialExcelParseRow,
  colOffset: number,
) {
  if (o.payload) {
    return {
      typeName: o.payload.typeName,
      supplyName: o.payload.supplyName,
      category1: o.payload.category1,
      category2: o.payload.category2,
      category3: o.payload.category3,
      productName: o.payload.productName,
      spec: o.payload.spec,
      specDetail1: o.payload.specDetail1,
      specDetail2: o.payload.specDetail2,
      specDetail3: o.payload.specDetail3,
      size: o.payload.size,
      unit: o.payload.unit,
      initialQty: o.payload.initialQty,
      unitPrice: o.payload.unitPrice,
      vendors: o.payload.vendors,
    };
  }

  // 실패 행(필수값 누락 등) — 업로드 raw 열에서 재구성
  const at = (i: number) => o.raw[colOffset + i];
  return {
    typeName: str(at(0)),
    supplyName: str(at(1)),
    category1: str(at(2)),
    category2: str(at(3)),
    category3: str(at(4)),
    productName: str(at(5)),
    spec: str(at(6)),
    specDetail1: str(at(7)),
    specDetail2: str(at(8)),
    specDetail3: str(at(9)),
    size: str(at(10)),
    unit: str(at(11)),
    initialQty: isBlankCell(at(12)) ? '' : parseIntCell(at(12)),
    unitPrice: isBlankCell(at(13)) ? '' : parseIntCell(at(13)),
    vendors: str(at(14)),
  };
}
