/**
 * 고객 계정 조회 - 요청
 * GET /api/manage/auth/vendor
 */
export interface GetManageAuthVendorApiForm {
  keyword: string;
  size: number | null;
  page: number | null;
}

export const defaultGetManageAuthVendorApiForm: GetManageAuthVendorApiForm = {
  keyword: '',
  size: 20,
  page: 1,
};

/**
 * 고객 계정 조회 - 응답
 * GET /api/manage/auth/vendor
 */
export interface GetManageAuthVendorForm {
  list: GetManageAuthVendorFormList[];
  page: number | null;
  size: number | null;
  totalCount: number | null;
  totalPage: number | null;
}

/**
 * 고객 계정 등록 - 요청
 * POST /api/manage/auth/vendor
 */
export interface PostManageAuthVendorApiForm {
  code: string | null;
  name: string | null;
  representative: string | null;
  personInChargeName: string | null;
  contact: string | null;
  uemail: string | null;
  managerId: string | null;
  typeOfIndustry: string | null;
  typeOfBusiness: string | null;
  bizNumber: string | null;
  city: string | null;
  street1: string | null;
  street2: string | null;
}

export const defaultPostManageAuthVendorApiForm: PostManageAuthVendorApiForm = {
  code: '',
  name: '',
  representative: '',
  personInChargeName: '',
  contact: '',
  uemail: '',
  managerId: '',
  typeOfIndustry: '',
  typeOfBusiness: '',
  bizNumber: '',
  city: '',
  street1: '',
  street2: '',
};

/**
 * 고객 계정 등록 - 응답
 * POST /api/manage/auth/vendor
 */
export interface PostManageAuthVendorForm {
  code: string;
  name: string;
  representative: string;
  personInChargeName: string;
  uemail: string;
  contact?: string;
}

/**
 * 고객 계정 삭제 - 요청
 * DELETE /api/manage/auth/vendor
 */
export type DeleteManageAuthVendorApiForm = DeleteManageAuthVendorApiFormItem[];

export interface DeleteManageAuthVendorApiFormItem {
  code: string;
}

/**
 * 고객 계정 수정 - 요청
 * PATCH /api/manage/auth/vendor
 */
export interface PatchManageAuthVendorApiForm {
  code: string;
  representative: string;
  managerId: string;
  contact: string;
  uemail: string;
}

export const defaultPatchManageAuthVendorApiForm: PatchManageAuthVendorApiForm =
  {
    code: '',
    representative: '',
    managerId: '',
    contact: '',
    uemail: '',
  };

/**
 * 고객 계정 수정 - 응답
 * PATCH /api/manage/auth/vendor
 */
export interface PatchManageAuthVendorForm {
  code: string;
  name: string;
  representative: string;
  personInChargeName: string;
  uemail: string;
  contact: string;
}

/**
 * 직원 계정 조회 - 요청
 * GET /api/manage/auth/sales
 */
export interface GetManageAuthSalesApiForm {
  keyword: string;
  size: number | null;
  page: number | null;
}

export const defaultGetManageAuthSalesApiForm: GetManageAuthSalesApiForm = {
  keyword: '',
  size: 20,
  page: 1,
};

/**
 * 직원 계정 조회 - 응답
 * GET /api/manage/auth/sales
 */
export interface GetManageAuthSalesForm {
  list: GetManageAuthSalesFormList[];
  page: number | null;
  size: number | null;
  totalCount: number | null;
  totalPage: number | null;
}

/**
 * 직원 계정 등록 - 요청
 * POST /api/manage/auth/sales
 */
export interface PostManageAuthSalesApiForm {
  name: string;
  sgrp: string;
}

export const defaultPostManageAuthSalesApiForm: PostManageAuthSalesApiForm = {
  name: '',
  sgrp: '',
};

/**
 * 직원 계정 등록 - 응답
 * POST /api/manage/auth/sales
 */
export interface PostManageAuthSalesForm {
  sgrpCode: string;
  name: string;
}

/**
 * 직원 계정 삭제 - 요청
 * DELETE /api/manage/auth/sales
 */
export type DeleteManageAuthSalesApiForm = {
  sgrp: string;
}[];

/**
 * 직원 계정 수정 - 요청
 * PATCH /api/manage/auth/sales
 */
export interface PatchManageAuthSalesApiForm {
  sgrp: string;
  name: string;
}

export const defaultPatchManageAuthSalesApiForm: PatchManageAuthSalesApiForm = {
  sgrp: '',
  name: '',
};

/**
 * 직원 계정 수정 - 응답
 * PATCH /api/manage/auth/sales
 */
export interface PatchManageAuthSalesForm {
  sgrpCode?: string;
  name?: string;
}

/**
 * 직원 비밀번호 초기화 - 요청
 * POST /api/manage/auth/sales/password/reset
 */
export type PostManageAuthSalesPasswordResetApiForm = {
  sgrp: string;
}[];

/**
 * 담당 거래처 목록 조회 - 요청
 * GET /api/manage/auth/sales/vendors
 */
export interface GetManageAuthSalesVendorsApiForm {
  sgrp: string;
}

export const defaultGetManageAuthSalesVendorsApiForm: GetManageAuthSalesVendorsApiForm =
  {
    sgrp: '',
  };

/**
 * 담당 거래처 목록 조회 - 응답
 * GET /api/manage/auth/sales/vendors
 */
export interface GetManageAuthSalesVendorsForm {
  code: string;
  name: string;
  representative: string;
  personInChargeName: string;
  uemail: string;
  contact: string;
}

export interface GetManageAuthVendorFormList {
  code: string;
  name: string;
  representative: string;
  personInChargeName: string;
  uemail: string;
  contact: string;
  sgrp: string;
}

export interface GetManageAuthSalesFormList {
  sgrpCode: string;
  name: string;
}

/**
 * 마스터 파일 업로드 - 요청
 * POST /api/manage/auth/master
 */
export interface PostManageAuthMasterApiForm {
  file: File | null;
}

export const defaultPostManageAuthMasterApiForm: PostManageAuthMasterApiForm = {
  file: null,
};

/**
 * 사용자 접속 목록 조회 - 요청
 * GET /api/manage/auth/today/session/list
 */
export interface GetManageAuthTodaySessionListApiForm {}

/**
 * 사용자 접속 목록 조회 - 응답
 * GET /api/manage/auth/today/session/list
 */
export interface GetManageAuthTodaySessionListForm {
  loginTime: string;
  role: string;
  uid: string;
  name: string;
}

/**
 * 월별 접속 목록 조회 - 요청
 * GET /api/manage/auth/monthly/session
 */
export interface GetManageAuthMonthlySessionApiForm {}

/**
 * 월별 접속 목록 조회 - 응답
 * GET /api/manage/auth/monthly/session
 */
export interface GetManageAuthMonthlySessionForm {
  month: number;
  userCount: number;
}

/**
 * 영업팀 목록/상세 - 응답
 * GET /api/manage/auth/teams
 * GET /api/manage/auth/teams/{teamCode}
 */
export interface GetManageAuthTeamsForm {
  teamCode: string;
  teamName: string;
  leaderSgrp: string | null;
  leaderName: string | null;
  memberCount: number | null;
  members?: string[];
}

/**
 * 영업팀장 지정 - 요청
 * PATCH /api/manage/auth/teams/{teamCode}/leader
 */
export interface PatchManageAuthTeamsLeaderApiForm {
  leaderSgrp: string;
}

/**
 * 영업관리(CE) 계정 목록 - 응답
 * GET /api/manage/auth/sales/ce
 */
export type GetManageAuthSalesCeForm = string[];

