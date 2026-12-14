import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { ProductBulkUpdateCreateReqType } from '../../page/product/bulkUpdate/interface/create';
import { ProductBulkUpdateUpdateReqType } from '../../page/product/bulkUpdate/interface/detail';
import { ProductBulkUpdateListSearchParamType } from '../../page/product/bulkUpdate/interface/list';

const url = 'api/product/bulk-update';

/** 일괄적용 작업 목록 조회 */
export async function getProductBulkUpdateListApi(
  data: ProductBulkUpdateListSearchParamType,
): Promise<DefaultResType> {
  try {
    const { pageNo, limit, status, description, keyword, startDate, endDate } =
      data;
    return await baseApi.get(url, {
      params: {
        pageNo,
        limit,
        ...(status ? { status } : {}),
        ...(description ? { description } : {}),
        ...(keyword ? { keyword } : {}),
        ...(startDate ? { startDate } : {}),
        ...(endDate ? { endDate } : {}),
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/** 일괄적용 작업 상세 조회 */
export async function getProductBulkUpdateDetailApi(
  productBulkUpdateId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${productBulkUpdateId}`);
  } catch (err: any) {
    return err?.response;
  }
}

/** 일괄적용 작업 등록 (즉시/예약) */
export async function createProductBulkUpdateApi(
  data: ProductBulkUpdateCreateReqType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

/** 일괄적용 작업 수정 (PENDING 예약건만) */
export async function updateProductBulkUpdateApi(
  productBulkUpdateId: number,
  data: ProductBulkUpdateUpdateReqType,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${productBulkUpdateId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

/** 일괄적용 작업 취소 (PENDING 예약건만, 논리 CANCELLED) */
export async function cancelProductBulkUpdateApi(
  productBulkUpdateId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${productBulkUpdateId}`);
  } catch (err: any) {
    return err?.response;
  }
}

/** 일괄적용 작업 즉시 실행 (기존 PENDING 건) */
export async function executeProductBulkUpdateApi(
  productBulkUpdateId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${productBulkUpdateId}/execute`);
  } catch (err: any) {
    return err?.response;
  }
}
