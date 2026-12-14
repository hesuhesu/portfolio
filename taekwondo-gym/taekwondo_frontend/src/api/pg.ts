import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = 'api/v1/gym/pg';

export async function postV1GymPgPaymentReqApi( // fcm token 입력
  g_master_id: string,
  gym_id: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/payment_req`, {
      g_master_id: g_master_id,
      gym_id: gym_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymPgPaymentResApi( // fcm token 입력
  data: any
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/payment_res`, data, {
        headers: {
          'Content-Type': 'application/json; charset=UTF-8',
        },
      });
  } catch (err: any) {
    return err?.response;
  }
} 