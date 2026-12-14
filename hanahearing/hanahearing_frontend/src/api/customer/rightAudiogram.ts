import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/customer';

export async function getCustomerAudiogramDefaultApi(
  customerId: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${customerId}/audiogram/default`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getCustomerAudiogramsApi(
  customerId: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${customerId}/audiograms`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postCustomerAudiogramApi(
  customerId: string,
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${customerId}/audiogram`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putCustomerAudiogramApi(
  customerId: string,
  audiogramId: number,
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(
      `${url}/${customerId}/audiogram/${audiogramId}`,
      data,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export async function deleteCustomerAudiogramApi(
  customerId: string,
  audiogramId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(
      `${url}/${customerId}/audiogram/${audiogramId}`,
    );
  } catch (err: any) {
    throw err?.response;
  }
}
