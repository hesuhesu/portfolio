/**
 * 데일리 리포트 업로드 - 요청
 * POST /api/daily/upload
 */
export interface PostDailyUploadApiForm {
  file: File | null;
}

export const defaultPostDailyUploadApiForm: PostDailyUploadApiForm = {
  file: null,
};

/**
 * 데일리 리포트 업로드 미리보기 - 요청
 * POST /api/daily/upload/preview
 */
export interface PostDailyUploadPreviewApiForm {
  file: File | null;
}

export const defaultPostDailyUploadPreviewApiForm: PostDailyUploadPreviewApiForm =
  {
    file: null,
  };

/**
 * 데일리 리포트 목록 조회 - 요청
 * GET /api/daily
 */
import {
  fromSearchField,
  normalizeSearchField,
  SearchFieldItem,
  toSearchField,
} from '../common/utils/searchField';

/** @deprecated `SearchFieldItem` 을 그대로 사용 (호환용 별칭) */
export type DailyReportSearchFieldItem = SearchFieldItem;

export interface GetDailyApiForm {
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  /**
   * 컬럼별 다중 필터 (AND).
   * 예: [{ key: 'deliveryNo', value: '8158' }, { key: 'coo', value: 'KR' }]
   * API 전송 시 JSON 문자열로 직렬화
   */
  searchField?: SearchFieldItem[];
  /** 전체 컬럼 OR 검색 키워드 */
  searchKeyword?: string;
}

export const defaultGetDailyApiForm: GetDailyApiForm = {
  page: '1',
  size: '10',
  sortBy: '',
  sortDirection: '',
  searchField: [],
  searchKeyword: '',
};

/**
 * @deprecated `toSearchField` 를 사용
 * 하위 호환용 — 내부 구현은 공통 유틸로 위임
 */
export const toDailySearchField = toSearchField;

/**
 * @deprecated `fromSearchField` 를 사용
 * 하위 호환용 — 내부 구현은 공통 유틸로 위임
 */
export const fromDailySearchField = fromSearchField;

/**
 * @deprecated `normalizeSearchField` 를 사용
 * 하위 호환용 — 내부 구현은 공통 유틸로 위임
 */
export const normalizeDailySearchField = normalizeSearchField;

/**
 * 데일리 리포트 목록 조회 - 응답
 * GET /api/daily
 */
export interface GetDailyForm {
  contents?: GetDailyFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}

export interface GetDailyFormContents {
  id?: number;
  deliveryNo?: string;
  lineNo?: string;
  orderNo?: string;
  materialNo?: string;
  description?: string;
  qty?: number;
  uom?: string;
  unitPrice?: number;
  extendedPrice?: number;
  coo?: string;
  hts2000?: string;
  trackNumber?: string;
}
