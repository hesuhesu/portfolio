import * as XLSX from 'xlsx-js-style';
import { isExposureDenied } from './formatExposureValue';

export type ExcelColumn<T> = {
  key: keyof T;
  label: string;
  width?: string;
  number?: boolean;
  highlight?: boolean;
  formatter?: (value: any, row: T, index: number) => any;
};

const materialTypeMap: Record<number, string> = {
  1: '주자재',
  2: '소모자재 및 기타',
  3: '신규',
};

const supplyTypeMap: Record<number, string> = {
  1: '지급',
  2: '미지급',
  3: '미지정',
};

export function downloadExcel<T>({
  fileName,
  columns,
  data,
  supply,
}: {
  fileName: string;
  columns: ExcelColumn<T>[];
  data: T[];
  supply?: string;
}) {
  const a = document.createElement('a');
  document.body.appendChild(a);

  const title =
    supply === '자재DATA'
      ? '자재 DATA 다운로드'
      : supply === '자재요청'
        ? '자재 지급 요청 현황 다운로드'
        : supply === '구매요청'
          ? '자재 구매 요청 현황 다운로드'
          : '';

  const headers = columns.map((col) => col.label);

  const rows = data.map((row, rowIndex) =>
    columns.map((col) => {
      let value: any = (row as any)[col.key];

      // No 컬럼
      if (col.label === 'No.') {
        value = rowIndex + 1;
      }

      // materialTypeId 변환
      else if (col.key === 'materialTypeId') {
        value = materialTypeMap[value] ?? value;
      }

      // supplyTypeId 변환
      else if (col.key === 'supplyTypeId') {
        value = supplyTypeMap[value] ?? value;
      }

      // 숫자 컬럼 — 비공개·신규는 문자열 유지
      else if (col.number === true && value !== '신규' && !isExposureDenied(value)) {
        const num = Number(value);
        if (!Number.isNaN(num)) value = num;
      }

      // 구버전 '권한 없음' → '비공개' 통일
      if (isExposureDenied(value)) {
        value = '비공개';
      }

      if (col.formatter) {
        return col.formatter(value, row, rowIndex);
      }

      return value ?? '';
    }),
  );

  // ✅ 제목 + 헤더 + 데이터
  const sheetData = [[title], headers, ...rows];

  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

  // ✅ A1~D1 병합
  worksheet['!merges'] = [
    {
      s: { r: 0, c: 0 },
      e: { r: 0, c: 3 },
    },
  ];

  // 🔥 px → wch 변환
  const pxToWch = (px?: number) => {
    if (!px) return 15;
    return Math.max(8, Math.floor(px / 7));
  };

  worksheet['!cols'] = columns.map((col) => ({
    wch: pxToWch(Number(col.width?.replace('px', ''))),
  }));

  // 공통 border
  const borderStyle = {
    top: { style: 'thin', color: { rgb: '000000' } },
    bottom: { style: 'thin', color: { rgb: '000000' } },
    left: { style: 'thin', color: { rgb: '000000' } },
    right: { style: 'thin', color: { rgb: '000000' } },
  };

  // 스타일 적용
  for (let rowIndex = 0; rowIndex < sheetData.length; rowIndex++) {
    for (let colIndex = 0; colIndex < columns.length; colIndex++) {
      const cellAddress = XLSX.utils.encode_cell({
        r: rowIndex,
        c: colIndex,
      });

      if (!worksheet[cellAddress]) continue;

      const column = columns[colIndex];

      let horizontal: 'center' | 'right' = 'center';

      const style: any = {
        border: borderStyle,
        alignment: {
          horizontal,
          vertical: 'center',
        },
      };
      // 데이터 영역 + number 컬럼 (비공개는 텍스트)
      if (
        rowIndex >= 2 &&
        column.number &&
        !isExposureDenied(worksheet[cellAddress].v)
      ) {
        horizontal = 'right';
        style.alignment.horizontal = 'right';
        style.numFmt = '#,##0';
      }

      // highlight 컬럼
      if (column.highlight) {
        style.fill = {
          patternType: 'solid',
          fgColor: { rgb: 'E7E6E6' },
        };
      }

      // 제목(A1) bold
      if (rowIndex === 0) {
        style.font = {
          bold: true,
        };
      }

      worksheet[cellAddress].s = style;
    }
  }

  // ✅ highlight 컬럼 배경색 적용
  columns.forEach((col, colIndex) => {
    if (!col.highlight) return;
  });

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

  const excelBuffer = XLSX.write(workbook, {
    bookType: 'xlsx',
    type: 'array',
    cellStyles: true,
  });

  const blob = new Blob([excelBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  const url = window.URL.createObjectURL(blob);

  a.href = url;
  a.download = fileName;
  a.click();

  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
}
