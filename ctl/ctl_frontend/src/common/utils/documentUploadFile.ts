/**
 * @file 선적 서류 업로드 — 파일 검증·표시·미리보기 유틸
 * @description 허용: PDF, JPG, PNG — 용량·업로드 시각·페이지 수 포맷
 */
import { formatNumberComma } from './format';

export const SHIPPING_DOCUMENT_EXTENSIONS = [
  '.pdf',
  '.jpg',
  '.jpeg',
  '.png',
] as const;

export const SHIPPING_DOCUMENT_ACCEPT =
  '.pdf,application/pdf,image/jpeg,image/png,.jpg,.jpeg,.png';

const PDF_MIME = 'application/pdf';

/** PDF 여부 (확장자·MIME) */
export const isPdfFile = (file: File): boolean => {
  const lowerName = file.name.toLowerCase();
  if (lowerName.endsWith('.pdf')) return true;
  return file.type !== '' && file.type === PDF_MIME;
};

/** XLSX 여부 — 선적 업로드 허용 대상 아님, 타 도메인 참고용 */
export const isXlsxFile = (file: File): boolean => {
  const lowerName = file.name.toLowerCase();
  if (lowerName.endsWith('.xlsx')) return true;
  return (
    file.type !== '' &&
    file.type ===
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  );
};

/** JPG·PNG 이미지 여부 */
export const isShippingImageFile = (file: File): boolean => {
  const lowerName = file.name.toLowerCase();
  if (
    lowerName.endsWith('.jpg') ||
    lowerName.endsWith('.jpeg') ||
    lowerName.endsWith('.png')
  ) {
    return true;
  }

  return file.type === 'image/jpeg' || file.type === 'image/png';
};

/** 선적 서류 업로드 허용 형식 (PDF, JPG, PNG) */
export const isShippingDocumentFile = (file: File): boolean =>
  isPdfFile(file) || isShippingImageFile(file);

/** 미리보기 방식 — PDF iframe vs 이미지 img */
export type ShippingDocumentPreviewMode = 'pdf' | 'image';

export const getShippingDocumentPreviewMode = (
  file: File,
): ShippingDocumentPreviewMode | null => {
  if (isPdfFile(file)) return 'pdf';
  if (isShippingImageFile(file)) return 'image';
  return null;
};

/** 파일명 기준 미리보기 방식 */
export const getShippingDocumentPreviewModeByFileName = (
  fileName?: string | null,
): ShippingDocumentPreviewMode | null => {
  if (!fileName) return null;
  const lowerName = fileName.toLowerCase();
  if (lowerName.endsWith('.pdf')) return 'pdf';
  if (
    lowerName.endsWith('.jpg') ||
    lowerName.endsWith('.jpeg') ||
    lowerName.endsWith('.png')
  ) {
    return 'image';
  }
  return null;
};

const SHIPPING_DOC_STORAGE_FOLDERS = new Set(['bl', 'inv', 'pl']);

/**
 * API fileUrl → 스토리지 상대 경로 (bl|inv|pl/파일명)
 * @description `/pl/uuid_파일.pdf`, `/ctl/ctl_upload/bl/...` 등 서브폴더 보존
 */
export const toShippingDocumentStorageRelativePath = (
  fileUrl: string,
  fileServerBase = '',
): string | null => {
  let path = fileUrl.trim().replace(/\\/g, '/');

  const base = fileServerBase.trim().replace(/\/$/, '');
  if (base && path.startsWith(base)) {
    path = path.slice(base.length);
  } else if (/^https?:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname;
    } catch {
      return null;
    }
  }

  path = path.replace(/^\/+/, '');

  // connectPath 접두(ctl_upload) 제거 후 bl|inv|pl/... 만 유지
  const uploadRootMatch = path.match(/^(?:ctl\/)?ctl_upload\/(.+)$/i);
  if (uploadRootMatch) {
    path = uploadRootMatch[1];
  }

  const segments = path.split('/').filter(Boolean);
  if (!segments.length) return null;

  const folderIndex = segments.findIndex((segment) =>
    SHIPPING_DOC_STORAGE_FOLDERS.has(segment.toLowerCase()),
  );
  if (folderIndex >= 0) {
    return segments.slice(folderIndex).join('/');
  }

  // 구 형식: 업로드 루트에 파일명만 저장된 경우
  return segments[segments.length - 1];
};

/**
 * 스토리지 fileUrl → 브라우저 미리보기 URL
 * @description API file_url 은 bl|inv|pl 서브폴더를 포함 — 경로 전체를 base에 결합
 * @env VITE_FILE_SERVER_URL — 예: `http://localhost:9744/ctl/ctl_upload`
 */
export const resolveStorageFileUrl = (
  fileUrl?: string | null,
): string | null => {
  if (!fileUrl?.trim()) return null;

  const trimmed = fileUrl.trim();
  const fileServerBase = (import.meta.env.VITE_FILE_SERVER_URL ?? '').trim();

  // 파일 서버 base와 무관한 완전한 외부 URL
  if (/^https?:\/\//i.test(trimmed)) {
    if (!fileServerBase || !trimmed.startsWith(fileServerBase.replace(/\/$/, ''))) {
      return trimmed;
    }
  }

  const relativePath = toShippingDocumentStorageRelativePath(
    trimmed,
    fileServerBase,
  );
  if (!relativePath) return null;

  if (!fileServerBase) {
    return `/${relativePath}`;
  }

  return `${fileServerBase.replace(/\/$/, '')}/${relativePath}`;
};

/** 로컬 File 원본 다운로드 */
export const downloadLocalFile = (file: File) => {
  const url = window.URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

/** 파일 확장자 라벨 (예: PDF, XLSX, JPG) */
export const getFileTypeLabel = (fileName: string): string => {
  const ext = fileName.split('.').pop()?.trim().toLowerCase();

  if (ext === 'jpeg') return 'JPG';
  return ext ? ext.toUpperCase() : 'FILE';
};

/** 용량 표시 (예: 1.2MB) */
export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
};

/** 업로드 시각 표시 (예: 2026-04-27 09:20) */
export const formatUploadDateTime = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
};

/** 목록 메타 한 줄 (용량 · 시각 · 페이지) */
export const formatUploadFileMeta = (
  bytes: number,
  uploadedAt: Date,
  pageCount: number | null,
): string => {
  const pageLabel =
    pageCount === null
      ? '페이지 확인 중'
      : pageCount > 0
        ? `${formatNumberComma(pageCount)}p`
        : '-';

  return `${formatFileSize(bytes)} · ${formatUploadDateTime(uploadedAt)} · ${pageLabel}`;
};

/**
 * PDF 바이너리에서 페이지 수 추정
 * @description 압축 PDF는 /Type /Page 문자열이 없을 수 있어 /Count 등 복수 전략 사용
 */
const estimatePdfPageCountFromBinary = (buffer: ArrayBuffer): number => {
  const binary = new TextDecoder('latin1').decode(buffer);

  // trailer·xref 근처 /Count N (Pages 딕셔너리) — 마지막 매치가 전체 페이지 수인 경우가 많음
  const countMatches = [...binary.matchAll(/\/Count\s+(\d+)/g)];
  for (let i = countMatches.length - 1; i >= 0; i -= 1) {
    const parsed = Number.parseInt(countMatches[i][1], 10);
    if (parsed > 0 && parsed < 10_000) {
      return parsed;
    }
  }

  // 비압축 PDF — 개별 Page 객체 (/Pages 제외)
  const pageMatches = binary.match(/\/Type\s*\/Page\b(?!s)/g);
  if (pageMatches?.length) {
    return pageMatches.length;
  }

  // linearized PDF 힌트
  const linearMatch = binary.match(/\/Linearized[\s\S]{0,500}?\/N\s+(\d+)/);
  if (linearMatch) {
    const parsed = Number.parseInt(linearMatch[1], 10);
    if (parsed > 0 && parsed < 10_000) {
      return parsed;
    }
  }

  // 유효 PDF이나 메타를 읽지 못한 경우 — 목록에 '확인 중'이 영구 표시되지 않도록 1장으로 간주
  return 1;
};

/**
 * PDF 페이지 수 — 파일 메타 읽기 실패 시에도 1 이상 반환
 */
export const getPdfPageCount = async (file: File): Promise<number> => {
  if (!isPdfFile(file)) return 0;

  try {
    const buffer = await file.arrayBuffer();
    return estimatePdfPageCountFromBinary(buffer);
  } catch {
    return 1;
  }
};

/** 이미지는 단일 파일 = 1장 */
export const getImagePageCount = (file: File): number => {
  if (!isShippingImageFile(file)) return 0;
  return 1;
};

/**
 * 형식별 페이지 수 — PDF 페이지 · 이미지 1장
 * @returns 0: 미지원 형식, 양수: 페이지 수(추정 포함)
 */
export const getDocumentPageCount = async (file: File): Promise<number> => {
  if (isPdfFile(file)) return getPdfPageCount(file);
  if (isShippingImageFile(file)) return getImagePageCount(file);

  return 0;
};
