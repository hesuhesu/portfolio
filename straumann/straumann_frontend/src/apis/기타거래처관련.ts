import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { GetVendorCommonDetailApiForm } from '../interfaces/기타거래처관련';

/**
 * 거래처 드롭박스 조회
 * GET /api/vendor/common
 */
export async function getVendorCommonApi(): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/vendor/common`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 거래처 상세정보 조회
 * GET /api/vendor/common/detail
 */
export async function getVendorCommonDetailApi(
  data?: GetVendorCommonDetailApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/vendor/common/detail`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}
