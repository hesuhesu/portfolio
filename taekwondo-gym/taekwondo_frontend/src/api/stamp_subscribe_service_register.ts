import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = 'api/v1/gym/service';

export async function postV1GymServiceApplyApi(
  gym_id: string | null,
  g_master_id: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/apply`, {
      gym_id: gym_id,
      g_master_id: g_master_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymServiceApplyTempApi(
  gym_id: string | null,
  g_master_id: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/apply_temp`, {
      gym_id: gym_id,
      g_master_id: g_master_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymServiceInfoApi(
  gym_id: string | null,
  g_master_id: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/info`, {
      gym_id: gym_id,
      g_master_id: g_master_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}
