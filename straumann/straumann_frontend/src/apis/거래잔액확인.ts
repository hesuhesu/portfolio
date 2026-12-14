import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 거래처별 거래잔액 내역 조회
 * GET /api/vendor/balance
 */
export async function getVendorBalanceApi(
  data: GetVendorBalanceApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data,
    };

    return await baseApi.get(`/api/vendor/balance`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 거래 잔액 파일 업로드
 * POST /api/vendor/balance
 */
export async function postVendorBalanceApi(
  data: PostVendorBalanceApiForm,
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

    return await baseApi.post(`/api/vendor/balance`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 거래처별 거래잔액 내역 삭제
 * DELETE /api/vendor/balance
 */
export async function deleteVendorBalanceApi(
  data?: DeleteVendorBalanceApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(`/api/vendor/balance`, { data });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * identifyKey 기준 거래잔액 내역 삭제
 * DELETE /api/vendor/balance/identify-key
 */
export async function deleteVendorBalanceIdentifyKeyApi(
  data?: DeleteVendorBalanceIdentifyKeyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`/api/vendor/balance/identify-key`, { data });
  } catch (err: any) {
    return err.response;
  }
}

import {
  DeleteVendorBalanceApiForm,
  DeleteVendorBalanceIdentifyKeyApiForm,
  GetVendorBalanceApiForm,
  PostVendorBalanceApiForm,
} from '../interfaces/거래잔액확인';
