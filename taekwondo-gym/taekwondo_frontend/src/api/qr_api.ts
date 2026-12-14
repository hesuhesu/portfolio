import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = 'api/v1/taekwondo';

export async function putV1TaekwondoAttApi(
  gym_id: string | null,
  user_id: string,
  att_type: string,
  qr_dt: string
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/att`, { gym_id: gym_id, user_id: user_id, att_type: att_type, qr_dt: qr_dt });
  } catch (err: any) {
    return err?.response;
  }
}
