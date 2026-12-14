import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  GetIncomingApiForm,
  GetIncomingIncomingIdForm,
  PostIncomingApiForm,
} from '../../page/incoming/interface/management';
import { GetIncomingFranchiseIdOrdersApiForm } from '../../page/incoming/interface/register';

const url = 'api/incoming';

export async function getIncomingIncomingIdApi(
  incomingId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${incomingId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getIncomingApi(
  data: GetIncomingApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getIncomingOrdersIdOrderItemsApi(
  ordersId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${ordersId}/orderItems`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getIncomingFranchiseIdOrdersApi(
  franchiseId: number,
  data: GetIncomingFranchiseIdOrdersApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${franchiseId}/orders`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postIncomingApi(
  data: PostIncomingApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

/** 본부 입고 등록 (주문 없이 등록) — POST /api/incoming/hq */
export async function postIncomingHqApi(
  data: PostIncomingApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/hq`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putIncomingIncomingId(
  data: GetIncomingIncomingIdForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data?.incomingId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putIncomingIncomingIdCancelApi(
  incomingId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${incomingId}/cancel`);
  } catch (err: any) {
    return err?.response;
  }
}
