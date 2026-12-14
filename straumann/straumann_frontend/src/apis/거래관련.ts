import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 거래 내역 조회
 * GET /api/vendor/transaction
 */
export async function getVendorTransactionApi(
  data: GetVendorTransactionApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data,
    };

    return await baseApi.get(`/api/vendor/transaction`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 거래 관련 엑셀 파일 업로드
 * POST /api/vendor/transaction
 */
export async function postVendorTransactionApi(
  data: PostVendorTransactionApiForm,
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

    return await baseApi.post(`/api/vendor/transaction`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 거래 내역 엑셀 다운로드
 * GET /api/vendor/transaction/excel
 */
export async function getVendorTransactionExcelApi(
  data?: GetVendorTransactionExcelApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/vendor/transaction/excel`, {
      ...queryConfig,
      responseType: 'arraybuffer', // ✅ 핵심 포인트
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 거래 내역 pdf 다운로드
 * GET /api/vendor/transaction/pdf
 */
export async function getVendorTransactionPdfApi(
  data?: GetVendorTransactionPdfApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/vendor/transaction/pdf`, {
      ...queryConfig,
      responseType: 'arraybuffer',
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 거래 내역 삭제
 * DELETE /api/vendor/transaction
 */
export async function deleteVendorTransactionApi(
  data?: DeleteVendorTransactionApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(`/api/vendor/transaction`, {
      data: data,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * identifyKey 기준 거래 내역 삭제
 * DELETE /api/vendor/transaction/identify-key
 */
export async function deleteVendorTransactionIdentifyKeyApi(
  data?: DeleteVendorTransactionIdentifyKeyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`/api/vendor/transaction/identify-key`, {
      data,
    });
  } catch (err: any) {
    return err.response;
  }
}

import {
  DeleteVendorTransactionApiForm,
  DeleteVendorTransactionIdentifyKeyApiForm,
  GetVendorTransactionApiForm,
  GetVendorTransactionExcelApiForm,
  GetVendorTransactionPdfApiForm,
  PostVendorTransactionApiForm,
} from '../interfaces/거래관련';
