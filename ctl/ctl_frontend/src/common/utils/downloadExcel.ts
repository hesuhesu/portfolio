import * as XLSX from 'xlsx-js-style';

export type ExcelColumn<T> = {
  key: keyof T;
  label: string;
  subKey?: string;
  subLabel?: string;
  number?: boolean;
};

export function downloadExcel<T>({
  fileName,
  columns,
  data,
}: {
  fileName: string;
  columns: ExcelColumn<T>[];
  data: T[];
}) {
  // ✅ 1. 헤더 생성 (절대 undefined 금지)
  const headerRow1: string[] = [];
  const headerRow2: string[] = [];

  columns.forEach((col) => {
    if (col.subKey) {
      headerRow1.push(col.label);
      headerRow2.push(col.subLabel ?? col.subKey);
    } else {
      headerRow1.push(col.label);
      headerRow2.push(''); // ❗ null 금지
    }
  });

  // ✅ 2. 데이터
  const rows = data.map((row) =>
    columns.map((col) => {
      const baseValue = row[col.key];

      if (col.subKey) {
        if (baseValue && typeof baseValue === 'object') {
          return (baseValue as any)[col.subKey] ?? '';
        }
        return baseValue ?? ''; // 🔥 fallback 추가
      }

      return baseValue ?? '';
    }),
  );
  const sheetData = [headerRow1, headerRow2, ...rows];

  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

  // ✅ 3. merge 처리 (rowSpan only)
  const merges: XLSX.Range[] = [];

  columns.forEach((col, colIndex) => {
    if (!col.subKey) {
      merges.push({
        s: { r: 0, c: colIndex },
        e: { r: 1, c: colIndex },
      });
    }
  });

  worksheet['!merges'] = merges;

  // ✅ 4. 기본 스타일 (엑셀처럼 보이게)
  const range = XLSX.utils.decode_range(worksheet['!ref']!);

  for (let r = range.s.r; r <= range.e.r; r++) {
    for (let c = range.s.c; c <= range.e.c; c++) {
      const cellAddress = XLSX.utils.encode_cell({ r, c });
      const cell = worksheet[cellAddress];
      if (!cell) continue;

      const col = columns[c]; // 🔥 추가

      cell.s = {
        alignment: {
          horizontal: col?.number && r >= 2 ? 'right' : 'center', // 데이터만 우측 정렬
          vertical: 'center',
        },
        border: {
          top: { style: 'thin' },
          bottom: { style: 'thin' },
          left: { style: 'thin' },
          right: { style: 'thin' },
        },
        font: r < 2 ? { bold: true } : {},
        ...(col?.number &&
          r >= 2 && {
            numFmt: '#,##0', // 🔥 숫자 포맷
          }),
      };
    }
  }

  // ✅ 5. 컬럼 width 적용
  worksheet['!cols'] = columns.map((col) => {
    if (!('width' in col) || !col.width) return { wch: 20 };

    const px = Number(col.width.toString().replace('px', ''));
    const wch = Math.max(5, Math.floor(px / 7));
    return { wch };
  });

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

  XLSX.writeFile(workbook, `${fileName}.xlsx`);
}
