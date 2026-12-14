import {
  CustomerMiddleReserveType,
  CustomerMiddleReserveValidType,
} from '../../page/customer/detail/middle/interface';
import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/reserve';

export async function postCustomerMiddleReserveApi(
  data: CustomerMiddleReserveType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putCustomerMiddleReserveApi(
  data: CustomerMiddleReserveType,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putCustomerMiddleReserveStatusApi(
  reserveId: number,
  newStatus: number,
  franchiseId: number,
  isSkipSend?: boolean,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/status`, {
      reserveId,
      newStatus,
      franchiseId,
      isSkipSend: isSkipSend ?? false,
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getCustomerMiddleReserveValidAtApi(
  data: CustomerMiddleReserveValidType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/validAt`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function deleteReserveReserveIdApi(
  reserveId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${reserveId}`);
  } catch (err: any) {
    throw err?.response;
  }
}
