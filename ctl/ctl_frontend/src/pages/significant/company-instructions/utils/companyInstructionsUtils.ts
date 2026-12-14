/**
 * @file 업체 지시사항 페이지 공통 유틸
 * @description 검색 기본값·목록 정규화·표시 포맷
 * @see main/Main.tsx — 목록 조회
 */
import dayjs from 'dayjs';
import { formatDisplayDate } from '../../../../common/utils/format';
import {
  defaultGetSpecialsCompanyInstructionsApiForm,
  type GetSpecialsCompanyInstructionsApiForm,
  type GetSpecialsCompanyInstructionsForm,
  type GetSpecialsCompanyInstructionsFormContents,
} from '../../../../interfaces/업체지시사항';

export const COMPANY_INSTRUCTIONS_QUERY_KEY = 'getSpecialsCompanyInstructions';

export const LIST_PAGE_SIZE = 10;

export const buildDefaultSearchParams =
  (): GetSpecialsCompanyInstructionsApiForm => ({
    ...defaultGetSpecialsCompanyInstructionsApiForm,
    startDate: dayjs().subtract(1, 'month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    page: '1',
    size: String(LIST_PAGE_SIZE),
  });

export const EMPTY_LIST: GetSpecialsCompanyInstructionsForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: LIST_PAGE_SIZE,
  totalPage: 0,
  last: true,
};

/** useGet select 가 빈 배열을 줄 수 있어 목록 형태로 통일 */
export const normalizeListResult = (
  raw: unknown,
): GetSpecialsCompanyInstructionsForm => {
  if (!raw || Array.isArray(raw)) return EMPTY_LIST;
  return raw as GetSpecialsCompanyInstructionsForm;
};

export const formatCreatedAt = (createdAt?: string) =>
  formatDisplayDate(createdAt);

export const getAuthorName = (
  item?: GetSpecialsCompanyInstructionsFormContents,
) => item?.createdBy?.name ?? '-';

/** 목록 내용 컬럼 — 제목 우선, 없으면 본문 */
export const getListContentLabel = (
  item: GetSpecialsCompanyInstructionsFormContents,
) => item.title?.trim() || item.content?.trim() || '-';

export type CompanyInstructionLocationState = {
  instruction?: GetSpecialsCompanyInstructionsFormContents;
};
