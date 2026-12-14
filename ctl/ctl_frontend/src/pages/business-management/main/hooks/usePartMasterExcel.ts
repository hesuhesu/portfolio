/**
 * @file 품목 엑셀 양식·목록 다운로드
 * @description 동적 컬럼 정의 기준 클라이언트 엑셀 생성 (신규 part-master API)
 * @see Tab2.tsx — 버튼 연동
 */
import * as XLSX from 'xlsx-js-style';
import { getCompanyCompanyIdPartMasterRowsApi } from '../../../../apis/파트마스터';
import type { SearchFieldItem } from '../../../../common/utils/searchField';
import {
  GetCompanyCompanyIdPartMasterColumnsForm,
  GetCompanyCompanyIdPartMasterRowsFormContents,
} from '../../../../interfaces/파트마스터';
import { getPartMasterCellValue } from './partMasterColumns';

const PART_MASTER_TEMPLATE_FILE_NAME = 'part_master_upload_template.xlsx';
const PART_MASTER_EXPORT_FILE_NAME = '파트마스터목록.xlsx';
const EXPORT_PAGE_SIZE = 100;

/** 검색 조건 기준 전체 행 조회 (searchKeyword · searchField) */
export const fetchAllPartMasterRows = async (
  companyId: number,
  searchKeyword: string,
  searchField: SearchFieldItem[] = [],
) => {
  const allRows: GetCompanyCompanyIdPartMasterRowsFormContents[] = [];
  let page = 1;
  let isLast = false;

  while (!isLast) {
    const res = await getCompanyCompanyIdPartMasterRowsApi({
      companyId: String(companyId),
      searchKeyword,
      searchField,
      page: String(page),
      size: String(EXPORT_PAGE_SIZE),
    });

    const result = res?.data?.result;
    allRows.push(...(result?.contents ?? []));
    isLast = result?.last ?? true;
    page += 1;
  }

  return allRows;
};

/** 워크시트 → 브라우저 파일 다운로드 */
const writeXlsxFile = (sheetData: string[][], fileName: string) => {
  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  XLSX.writeFile(workbook, fileName);
};

/** 업로드 양식 — 1행 헤더만 포함 (서버 업로드 규격과 동일) */
export const downloadPartMasterUploadTemplate = (
  columns: GetCompanyCompanyIdPartMasterColumnsForm[],
) => {
  const headers = columns.map((column) => column.label ?? '');
  writeXlsxFile([headers], PART_MASTER_TEMPLATE_FILE_NAME);
};

/** 검색 조건 기준 전체 행 조회 후 엑셀 다운로드 */
export const downloadPartMasterExport = async (
  companyId: number,
  searchKeyword: string,
  columns: GetCompanyCompanyIdPartMasterColumnsForm[],
  searchField: SearchFieldItem[] = [],
) => {
  const allRows = await fetchAllPartMasterRows(
    companyId,
    searchKeyword,
    searchField,
  );

  const headers = columns.map((column) => column.label ?? '');
  const rows = allRows.map((row) =>
    columns.map((column) => getPartMasterCellValue(row.values, column.id) || ''),
  );

  writeXlsxFile([headers, ...rows], PART_MASTER_EXPORT_FILE_NAME);
};
