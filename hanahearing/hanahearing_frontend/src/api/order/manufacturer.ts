import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

export interface UpdateManufacturerStatusReq {
  statusType: 'processed' | 'hold' | 'canceled';
  cancelReason?: string; // 취소 시 필수
}

const url = 'api/manufacturer/orders';

/**
 * 제조사 주문 목록 조회
 * @param params 검색 조건 (날짜, 키워드, 페이징 등)
 * @returns 주문 목록
 */
export async function getManufacturerOrders(
  params: any,
): Promise<DefaultResType> {
  return await baseApi.get(`${url}/list`, { params });
}

/**
 * 제조사 주문 상세 조회
 * @param ordersId 주문 ID
 * @returns 주문 상세 정보
 */
export async function getManufacturerOrderDetail(
  ordersId: number,
): Promise<DefaultResType> {
  return await baseApi.get(`${url}/${ordersId}`);
}

/**
 * 제조사 주문 상태 업데이트
 * @param ordersId 주문 ID
 * @param statusType 상태 타입 (processed/hold/canceled)
 */
export async function updateManufacturerStatus(
  ordersId: number,
  statusType: 'processed' | 'hold' | 'canceled',
): Promise<DefaultResType> {
  return await baseApi.post(`${url}/${ordersId}/status`, { statusType });
}

/**
 * 제조사 주문 상품 상태 업데이트 (ordersItemId 기준)
 * @param ordersItemId 주문 상품 ID
 * @param statusType 상태 타입 (processed/hold/canceled)
 * @param cancelReason 취소 사유 (취소 시 필수)
 */
export async function updateManufacturerOrderItemStatusApi(
  ordersItemId: number,
  statusType: 'processed' | 'hold' | 'canceled',
  cancelReason?: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/item/${ordersItemId}/status`, {
      statusType,
      cancelReason,
    });
  } catch (err: any) {
    return err?.response;
  }
}
