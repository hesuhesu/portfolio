export const EXCEL_EXTENSIONS = ['.xls', '.xlsx'] as const;

export const EXCEL_ACCEPT =
  '.xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

const EXCEL_MIME_TYPES = new Set([
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
]);

export const isExcelFile = (file: File): boolean => {
  const lowerName = file.name.toLowerCase();
  const hasValidExtension = EXCEL_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext),
  );

  if (hasValidExtension) return true;

  return file.type !== '' && EXCEL_MIME_TYPES.has(file.type);
};

export const pickFirstExcelFile = (fileList: FileList): File | null => {
  return Array.from(fileList).find(isExcelFile) ?? null;
};

/** API fileName 전송 시 .xls / .xlsx 확장자 제거 */
export const stripExcelExtension = (fileName: string): string => {
  const trimmed = fileName.trim();
  const lower = trimmed.toLowerCase();

  for (const ext of EXCEL_EXTENSIONS) {
    if (lower.endsWith(ext)) {
      return trimmed.slice(0, trimmed.length - ext.length);
    }
  }

  return trimmed;
};
