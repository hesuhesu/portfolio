/**
 * 내정보 조회 - 요청
 * GET /api/my
 */
export interface GetMyApiForm {}

/**
 * 내정보 조회 - 응답
 * GET /api/my
 */
export interface GetMyForm {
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
  /** 시스템 역할 — 1: 일반 사용자, 2: 관리자 (JWT role claim과 동일) */
  role?: string;
  menuPermissions?: GetMyFormMenuPermissions[];
}

/**
 * 내정보 수정 - 요청
 * PUT /api/my
 */
export interface PutMyApiForm {
  name: string;
  positionId: string;
  departmentId: string;
  email: string;
  phone?: string;
  password?: string;
}

export const defaultPutMyApiForm: PutMyApiForm = {
  name: '',
  positionId: '',
  departmentId: '',
  email: '',
  phone: '',
  password: '',
};

export interface GetMyFormMenuPermissions {
  menuId?: number;
  menuName?: string;
  role?: number;
}

export interface PutMyFormMenuPermissions {
  menuId?: number;
  menuName?: string;
  role?: number;
}
