import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { PostV1DshbInfoApiForm } from '../interface/dashboard';

const url = 'api/v1/dshb';

export async function postV1DshbInfoApi(
  data: PostV1DshbInfoApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/info`, data);
  } catch (err: any) {
    return err?.response;
  }
}
