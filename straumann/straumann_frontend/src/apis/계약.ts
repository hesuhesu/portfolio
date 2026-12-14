import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 계약 목록 조회
 * GET /api/contract
 */
export async function getContractApi(
  data?: GetContractApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/contract`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 계약 목록 조회 - 총 금액 계산
 * GET /api/contract/total
 */
export async function getContractTotalApi(
  data?: GetContractTotalApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/contract/total`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 계약 등록
 * POST /api/contract
 */
export async function postContractApi(
  data?: PostContractApiForm,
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

    return await baseApi.post(`/api/contract`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 계약 수정
 * PATCH /api/contract
 */
export async function patchContractApi(
  data?: PatchContractApiForm,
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

    return await baseApi.patch(`/api/contract`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 계약 삭제
 * DELETE /api/contract
 */
export async function deleteContractApi(
  data?: DeleteContractApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data,
    };

    return await baseApi.delete(`/api/contract`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 계약 상세 조회
 * GET /api/contract/detail/{id}
 */
export async function getContractDetailIdApi(
  data?: GetContractDetailIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/contract/detail/${data?.id}`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

import {
  DeleteContractApiForm,
  GetContractApiForm,
  GetContractDetailIdApiForm,
  GetContractTotalApiForm,
  PatchContractApiForm,
  PostContractApiForm,
} from '../interfaces/계약';
