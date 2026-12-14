import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 고객 계정 조회
 * GET /api/manage/auth/vendor
 */
export async function getManageAuthVendorApi(
  data: GetManageAuthVendorApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data,
    };

    return await baseApi.get(`/api/manage/auth/vendor`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 고객 계정 등록
 * POST /api/manage/auth/vendor
 */
export async function postManageAuthVendorApi(
  data: PostManageAuthVendorApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/manage/auth/vendor`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 고객 계정 삭제
 * DELETE /api/manage/auth/vendor
 */
export async function deleteManageAuthVendorApi(
  data: DeleteManageAuthVendorApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data,
    };

    return await baseApi.delete(`/api/manage/auth/vendor`, {
      data,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 고객 계정 수정
 * PATCH /api/manage/auth/vendor
 */
export async function patchManageAuthVendorApi(
  data: PatchManageAuthVendorApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.patch(`/api/manage/auth/vendor`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 직원 계정 조회
 * GET /api/manage/auth/sales
 */
export async function getManageAuthSalesApi(
  data: GetManageAuthSalesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data,
    };

    return await baseApi.get(`/api/manage/auth/sales`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 직원 계정 등록
 * POST /api/manage/auth/sales
 */
export async function postManageAuthSalesApi(
  data: PostManageAuthSalesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/manage/auth/sales`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 직원 계정 삭제
 * DELETE /api/manage/auth/sales
 */
export async function deleteManageAuthSalesApi(
  data: DeleteManageAuthSalesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data,
    };

    return await baseApi.delete(`/api/manage/auth/sales`, {
      data,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 직원 계정 수정
 * PATCH /api/manage/auth/sales
 */
export async function patchManageAuthSalesApi(
  data: PatchManageAuthSalesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.patch(`/api/manage/auth/sales`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 직원 비밀번호 초기화
 * POST /api/manage/auth/sales/password/reset
 */
export async function postManageAuthSalesPasswordResetApi(
  data: PostManageAuthSalesPasswordResetApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/manage/auth/sales/password/reset`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 담당 거래처 목록 조회
 * GET /api/manage/auth/sales/vendors
 */
export async function getManageAuthSalesVendorsApi(
  data: GetManageAuthSalesVendorsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data,
    };

    return await baseApi.get(`/api/manage/auth/sales/vendors`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 마스터 파일 업로드
 * POST /api/manage/auth/master
 */
export async function postManageAuthMasterApi(
  data?: PostManageAuthMasterApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    Object.entries(data || {}).forEach(([k, v]) => {
      if (Array.isArray(v)) {
        v.forEach((val) => {
          if (
            typeof val === 'object' &&
            !(val instanceof File) &&
            !(val instanceof Blob)
          ) {
            formData.append(k, JSON.stringify(val));
          } else {
            formData.append(k, val as any);
          }
        });
      } else if (v !== undefined && v !== null) {
        if (
          typeof v === 'object' &&
          !(v instanceof File) &&
          !(v instanceof Blob)
        ) {
          formData.append(k, JSON.stringify(v));
        } else {
          formData.append(k, v as any);
        }
      }
    });

    const queryConfig = {
      headers: { 'Content-Type': 'multipart/form-data' },
    };

    return await baseApi.post(`/api/manage/auth/master`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 월별 접속 목록 조회
 * GET /api/manage/auth/monthly/session
 */
export async function getManageAuthMonthlySessionApi(
  data?: GetManageAuthMonthlySessionApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/manage/auth/monthly/session`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 사용자 접속 목록 조회
 * GET /api/manage/auth/today/session/list
 */
export async function getManageAuthTodaySessionListApi(
  data?: GetManageAuthTodaySessionListApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/manage/auth/today/session/list`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

import {
  DeleteManageAuthSalesApiForm,
  DeleteManageAuthVendorApiForm,
  GetManageAuthMonthlySessionApiForm,
  GetManageAuthSalesApiForm,
  GetManageAuthSalesVendorsApiForm,
  GetManageAuthTodaySessionListApiForm,
  GetManageAuthVendorApiForm,
  PatchManageAuthSalesApiForm,
  PatchManageAuthTeamsLeaderApiForm,
  PatchManageAuthVendorApiForm,
  PostManageAuthMasterApiForm,
  PostManageAuthSalesApiForm,
  PostManageAuthSalesPasswordResetApiForm,
  PostManageAuthVendorApiForm,
} from '../interfaces/계정관리';

/**
 * 영업팀 목록 조회
 * GET /api/manage/auth/teams
 */
export async function getManageAuthTeamsApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`/api/manage/auth/teams`);
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 영업팀 상세 조회
 * GET /api/manage/auth/teams/{teamCode}
 */
export async function getManageAuthTeamsTeamCodeApi(
  teamCode: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`/api/manage/auth/teams/${teamCode}`);
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 영업팀장 지정
 * PATCH /api/manage/auth/teams/{teamCode}/leader
 */
export async function patchManageAuthTeamsLeaderApi(
  teamCode: string,
  data: PatchManageAuthTeamsLeaderApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `/api/manage/auth/teams/${teamCode}/leader`,
      data,
    );
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 영업팀장 지정 해제
 * DELETE /api/manage/auth/teams/{teamCode}/leader
 */
export async function deleteManageAuthTeamsLeaderApi(
  teamCode: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`/api/manage/auth/teams/${teamCode}/leader`);
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 영업팀원 추가
 * POST /api/manage/auth/teams/{teamCode}/members/{memberSgrp}
 */
export async function postManageAuthTeamsMemberApi(
  teamCode: string,
  memberSgrp: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `/api/manage/auth/teams/${teamCode}/members/${memberSgrp}`,
    );
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 영업팀원 제거
 * DELETE /api/manage/auth/teams/{teamCode}/members/{memberSgrp}
 */
export async function deleteManageAuthTeamsMemberApi(
  teamCode: string,
  memberSgrp: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(
      `/api/manage/auth/teams/${teamCode}/members/${memberSgrp}`,
    );
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 영업관리(CE) 계정 목록
 * GET /api/manage/auth/sales/ce
 */
export async function getManageAuthSalesCeApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`/api/manage/auth/sales/ce`);
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 영업관리(CE) 지정
 * PATCH /api/manage/auth/sales/{sgrp}/ce
 */
export async function patchManageAuthSalesCeApi(
  sgrp: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`/api/manage/auth/sales/${sgrp}/ce`);
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 영업관리(CE) 해제
 * DELETE /api/manage/auth/sales/{sgrp}/ce
 */
export async function deleteManageAuthSalesCeApi(
  sgrp: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`/api/manage/auth/sales/${sgrp}/ce`);
  } catch (err: any) {
    return err.response;
  }
}