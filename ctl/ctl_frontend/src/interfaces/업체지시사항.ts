import dayjs from 'dayjs';
import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 업체 지시사항 목록 조회 - 요청
 * GET /api/specials/company-instructions
 */
export interface GetSpecialsCompanyInstructionsApiForm {
  startDate?: string;
  endDate?: string;
  searchKeyword?: string;
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  /** 컬럼별 다중 필터 (AND). API 전송 시 JSON 문자열로 직렬화 */
  searchField?: SearchFieldItem[];
}

export const defaultGetSpecialsCompanyInstructionsApiForm: GetSpecialsCompanyInstructionsApiForm =
  {
    startDate: '',
    endDate: '',
    searchKeyword: '',
    page: '',
    size: '',
    sortBy: '',
    sortDirection: '',
    searchField: [],
  };

/**
 * 업체 지시사항 목록 조회 - 응답
 * GET /api/specials/company-instructions
 */
export interface GetSpecialsCompanyInstructionsForm {
  contents?: GetSpecialsCompanyInstructionsFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetSpecialsCompanyInstructionsFormContentsCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetSpecialsCompanyInstructionsFormContents {
  id?: number;
  instructionId?: string;
  title?: string;
  content?: string;
  createdBy?: GetSpecialsCompanyInstructionsFormContentsCreatedBy;
  createdAt?: string;
}

/**
 * 업체 지시사항 수정 - 요청
 * PUT /api/specials/company-instructions
 */
export interface PutSpecialsCompanyInstructionsApiForm {
  id: string;
  instructionId: string;
  title: string;
  content: string;
}

export const defaultPutSpecialsCompanyInstructionsApiForm: PutSpecialsCompanyInstructionsApiForm =
  {
    id: '',
    instructionId: '',
    title: '',
    content: '',
  };

/**
 * 업체 지시사항 등록 - 요청
 * POST /api/specials/company-instructions
 */
export interface PostSpecialsCompanyInstructionsApiForm {
  instructionId: string;
  title: string;
  content: string;
}

export const defaultPostSpecialsCompanyInstructionsApiForm: PostSpecialsCompanyInstructionsApiForm =
  {
    instructionId: '',
    title: '',
    content: '',
  };

/**
 * 업체 지시사항 삭제 - 요청
 * DELETE /api/specials/company-instructions/{id}
 */
export interface DeleteSpecialsCompanyInstructionsIdApiForm {
  id: string | number | null;
}

export const defaultDeleteSpecialsCompanyInstructionsIdApiForm: DeleteSpecialsCompanyInstructionsIdApiForm =
  {
    id: '',
  };

export interface PutSpecialsCompanyInstructionsFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutSpecialsCompanyInstructionsFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostSpecialsCompanyInstructionsFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostSpecialsCompanyInstructionsFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}
