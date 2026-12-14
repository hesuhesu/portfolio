import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = '/api/example';

export async function getExampleApi(
  data: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/example`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postExampleApi(
  data: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/example`, data);
  } catch (err: any) {
    return err?.response;
  }
}
