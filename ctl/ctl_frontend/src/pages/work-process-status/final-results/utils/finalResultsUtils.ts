/**
 * @file 최종 결과지 페이지 공통 유틸
 * @description 검색 기본값·목록 정규화·파일 다운로드
 * @apis GET /api/results
 */
import dayjs from 'dayjs';
import { formatDisplayDateTime } from '../../../../common/utils/format';
import {
  defaultGetResultsApiForm,
  type GetResultsApiForm,
  type GetResultsForm,
} from '../../../../interfaces/최종결과지';

export const LIST_PAGE_SIZE = 10;

/** URL 쿼리 기본값 — 기간·페이지·정렬 */
export const buildDefaultSearchParams = (): GetResultsApiForm => ({
  ...defaultGetResultsApiForm,
  page: '1',
  size: String(LIST_PAGE_SIZE),
});

export const EMPTY_LIST: GetResultsForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: LIST_PAGE_SIZE,
  totalPage: 0,
  last: true,
};

/** useGetResults select 결과를 목록 형태로 통일 */
export const normalizeResultsList = (raw: unknown): GetResultsForm => {
  if (!raw || Array.isArray(raw)) return EMPTY_LIST;
  return raw as GetResultsForm;
};

export const formatCreatedAt = (createdAt?: string) =>
  formatDisplayDateTime(createdAt);

/** 저장소 URL에서 파일명 추출 */
export const extractFileNameFromUrl = (url?: string | null) => {
  if (!url?.trim()) return 'final-result.xlsx';
  const segments = url.trim().replace(/\\/g, '/').split('/');
  return segments[segments.length - 1] || 'final-result.xlsx';
};

/**
 * file server base(절대 URL 또는 path)의 pathname 접두를 제거
 * @description `/ctl/files-ctl/...` + base `http://host/ctl/files-ctl` → 중복 path 방지
 */
const stripFileServerBasePath = (
  path: string,
  fileServerBase: string,
): string => {
  const base = fileServerBase.trim().replace(/\/$/, '');
  if (!base) return path.replace(/^\/+/, '');

  let basePath = base;
  if (/^https?:\/\//i.test(base)) {
    try {
      basePath = new URL(base).pathname.replace(/\/$/, '');
    } catch {
      return path.replace(/^\/+/, '');
    }
  }

  const normalizedBasePath = basePath.replace(/^\/+/, '');
  let normalizedPath = path.replace(/^\/+/, '');

  if (
    normalizedBasePath &&
    (normalizedPath === normalizedBasePath ||
      normalizedPath.startsWith(`${normalizedBasePath}/`))
  ) {
    normalizedPath = normalizedPath
      .slice(normalizedBasePath.length)
      .replace(/^\/+/, '');
  }

  return normalizedPath;
};

/** 최종 결과지 fileUrl → 스토리지 상대 경로 추출 */
const toFinalResultStorageRelativePath = (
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

  // VITE_FILE_SERVER_URL pathname(/ctl/files-ctl 등) 접두 제거 — 중복 결합 방지
  path = stripFileServerBasePath(path, fileServerBase);

  // 레거시 connectPath 접두(ctl_upload / files-ctl) 제거 후 final-result/... 유지
  const uploadRootMatch = path.match(
    /^(?:ctl\/)?(?:ctl_upload|files-ctl)\/(.+)$/i,
  );
  if (uploadRootMatch) {
    return uploadRootMatch[1];
  }

  return path || null;
};

/**
 * 최종 결과지 파일 URL 정규화
 * @description
 * - 절대 URL: 그대로 사용
 * - file server base 포함 URL: base를 제거한 상대경로를 다시 base에 결합
 * - 상대/루트 경로: VITE_FILE_SERVER_URL 기준으로 결합
 * @env VITE_FILE_SERVER_URL — 예: `http://redcube.pw:8100/ctl/files-ctl`
 */
export const resolveFinalResultFileUrl = (
  url?: string | null,
): string | null => {
  if (!url?.trim()) return null;

  const trimmed = url.trim();
  const fileServerBase = (import.meta.env.VITE_FILE_SERVER_URL ?? '').trim();
  const normalizedBase = fileServerBase.replace(/\/$/, '');

  if (/^https?:\/\//i.test(trimmed)) {
    if (!normalizedBase || !trimmed.startsWith(normalizedBase)) {
      return trimmed;
    }
  }

  const relativePath = toFinalResultStorageRelativePath(
    trimmed,
    fileServerBase,
  );
  if (!relativePath) return null;

  if (!normalizedBase) {
    return `/${relativePath}`;
  }

  return `${normalizedBase}/${relativePath}`;
};

/** blob URL로 동일 출처 다운로드 트리거 — cross-origin `<a download>` 페이지 이탈 방지 */
const triggerBlobDownload = (blob: Blob, fileName: string) => {
  const blobUrl = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = fileName;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(blobUrl);
};

/**
 * 최종 결과지 엑셀 다운로드
 * @description fetch→blob으로 다운로드. 실패 시 false (호출부에서 모달 처리)
 * @returns 성공 여부
 */
export const downloadFinalResultFile = async (
  url?: string | null,
): Promise<boolean> => {
  const resolvedUrl = resolveFinalResultFileUrl(url);
  if (!resolvedUrl) return false;

  const requestUrl = encodeURI(resolvedUrl);
  const fileName = extractFileNameFromUrl(url);

  try {
    const response = await fetch(requestUrl, { credentials: 'include' });
    const contentType = response.headers.get('content-type') ?? '';

    // 잘못된 path로 API/핸들러가 JSON 오류(E999999 등)를 반환하는 경우
    if (!response.ok || contentType.includes('application/json')) {
      return false;
    }

    const blob = await response.blob();
    if (blob.type.includes('application/json')) {
      return false;
    }

    triggerBlobDownload(blob, fileName);
    return true;
  } catch {
    // CORS 등으로 fetch 불가 시 — 같은 창 이탈 없이 새 탭으로 열기
    window.open(requestUrl, '_blank', 'noopener,noreferrer');
    return true;
  }
};

/** 생성일 표시 — dayjs 파싱 실패 시 원문 반환 */
export const formatResultCreatedAt = (createdAt?: string) => {
  if (!createdAt) return '-';
  const formatted = dayjs(createdAt);
  return formatted.isValid()
    ? formatted.format('YYYY-MM-DD HH:mm')
    : formatCreatedAt(createdAt);
};
