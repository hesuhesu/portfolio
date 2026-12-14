import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  RevenuesManagementDetailType,
  RevenuesManagementListSearchParamType,
} from '../../page/revenues/interface/management';

const url = 'api/purchase';

export async function getRevenuesManagementListFilteredApi(
  data: RevenuesManagementListSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/filtered`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getRevenuesManagementDetailApi(
  data: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postRevenuesManagementApi(
  data: RevenuesManagementDetailType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putRevenuesManagementApi(
  data: RevenuesManagementDetailType,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data.purchaseId}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function deleteRevenuesManagementApi(
  data: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}`, {}, { params: { purchaseId: data } });
  } catch (err: any) {
    throw err?.response;
  }
}
