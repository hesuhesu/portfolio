import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 사용자 목록 조회 - 요청
 * GET /api/member
 */
export interface GetMemberApiForm {
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  status?: string;
  searchKeyword?: string;
  positionId?: string;
  /**
   * 컬럼별 다중 필터 (AND).
   * API 전송 시 JSON 문자열로 직렬화 (searchField.ts 참고)
   */
  searchField?: SearchFieldItem[];
}

export const defaultGetMemberApiForm: GetMemberApiForm = {
  page: '1',
  size: '10',
  sortBy: '',
  sortDirection: '',
  status: '',
  searchKeyword: '',
  positionId: '',
  searchField: [],
};

/**
 * 사용자 목록 조회 - 응답
 * GET /api/member
 */
export interface GetMemberForm {
  contents?: GetMemberFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetMemberFormContents {
  id?: number;
  identifyKey?: string;
  loginId?: string;
  name?: string;
  email?: string;
  department?: string;
  position?: string;
  status?: string;
}

/**
 * 사용자 세부정보 수정 - 요청
 * PUT /api/member
 */
export interface PutMemberApiForm {
  id: string;
  identifyKey: string;
  name: string;
  loginId: string;
  positionId: string;
  status: string;
  departmentId: string;
  email: string;
  phone?: string;
  joinDate?: string;
  menuPermissions?: PutMemberApiFormMenuPermissions[];
}
export interface PutMemberApiFormMenuPermissions {
  menuId: string;
  role?: string;
}

export const defaultPutMemberApiForm: PutMemberApiForm = {
  id: '',
  identifyKey: '',
  name: '',
  loginId: '',
  positionId: '',
  status: '',
  departmentId: '',
  email: '',
  phone: '',
  joinDate: '',
  menuPermissions: [],
};

/**
 * 사용자 추가 - 요청
 * POST /api/member
 */
export interface PostMemberApiForm {
  name: string;
  loginId: string;
  positionId: string;
  departmentId: string;
  email: string;
  phone?: string;
  joinDate?: string;
}

export const defaultPostMemberApiForm: PostMemberApiForm = {
  name: '',
  loginId: '',
  positionId: '',
  departmentId: '',
  email: '',
  phone: '',
  joinDate: '',
};

/**
 * 비밀번호 초기화 - 요청
 * PATCH /api/member/password
 */
export interface PatchMemberPasswordApiForm {
  id: string;
  identifyKey: string;
}

export const defaultPatchMemberPasswordApiForm: PatchMemberPasswordApiForm = {
  id: '',
  identifyKey: '',
};

/**
 * 직책 조회 - 요청
 * GET /api/member/positions
 */
export interface GetMemberPositionsApiForm {}

/**
 * 직책 조회 - 응답
 * GET /api/member/positions
 */
export interface GetMemberPositionsForm {
  id?: number;
  name?: string;
}

/**
 * 사용자 목록 엑셀 추출 - 요청
 * GET /api/member/export
 */
export interface GetMemberExportApiForm {
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  status?: string;
  searchKeyword?: string;
  positionId?: string;
}

export const defaultGetMemberExportApiForm: GetMemberExportApiForm = {
  page: '1',
  size: '10',
  sortBy: '',
  sortDirection: '',
  status: '',
  searchKeyword: '',
  positionId: '',
};

/**
 * 사용자 목록 엑셀 추출 - 응답
 * GET /api/member/export
 */
export interface GetMemberExportForm {}

/**
 * 사용자 세부정보 조회 - 요청
 * GET /api/member/detail
 */
export interface GetMemberDetailApiForm {
  id: string;
  identifyKey: string;
}

export const defaultGetMemberDetailApiForm: GetMemberDetailApiForm = {
  id: '',
  identifyKey: '',
};

/**
 * 사용자 세부정보 조회 - 응답
 * GET /api/member/detail
 */
export interface GetMemberDetailForm {
  id?: number;
  identifyKey?: string;
  name?: string;
  loginId?: string;
  position?: string;
  status?: string;
  department?: string;
  email?: string;
  phone?: string;
  joinDate?: string;
  lastLoginTime?: string;
  menuPermissions?: GetMemberDetailFormMenuPermissions[];
}
export interface GetMemberDetailFormMenuPermissions {
  menuId?: number;
  menuName?: string;
  role?: number;
}

/**
 * 부서 조회 - 요청
 * GET /api/member/departments
 */
export interface GetMemberDepartmentsApiForm {}

/**
 * 부서 조회 - 응답
 * GET /api/member/departments
 */
export interface GetMemberDepartmentsForm {
  id?: number;
  name?: string;
}

export interface PutMemberFormMenuPermissions {
  menuId?: number;
  menuName?: string;
  role?: number;
}
