import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  ReturnsListSearchParamType,
  ReturnsUpdateStatusType,
} from '../../page/returns/interface';

const url = 'api/returns';

export async function insertReturnsApi(data: any): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getReturnsListApi(
  data: ReturnsListSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getReturnsDetailApi(
  data: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${data}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function updateReturnsStatusApi(
  data: ReturnsUpdateStatusType,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/status`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getReturnsInventoryApi(
  data: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/inventory/${data}`);
  } catch (err: any) {
    throw err?.response;
  }
}
