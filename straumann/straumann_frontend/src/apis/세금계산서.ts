import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 세금계산서 목록 조회
 * GET /api/tax
 */
export async function getTaxApi(data?: GetTaxApiForm): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/tax`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 세금계산서 파일 업로드
 * POST /api/tax
 */
export async function postTaxApi(
  data?: PostTaxApiForm,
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

    return await baseApi.post(`/api/tax`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 세금계산서 삭제
 * DELETE /api/tax
 */
export async function deleteTaxApi(
  data?: DeleteTaxApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(`/api/tax`, {
      data: data,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * identifyKey 기준 세금계산서 내역 삭제
 * DELETE /api/tax/identify-key
 */
export async function deleteTaxIdentifyKeyApi(
  data?: DeleteTaxIdentifyKeyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`/api/tax/identify-key`, { data });
  } catch (err: any) {
    return err.response;
  }
}

import {
  DeleteTaxApiForm,
  DeleteTaxIdentifyKeyApiForm,
  GetTaxApiForm,
  PostTaxApiForm,
} from '../interfaces/세금계산서';
