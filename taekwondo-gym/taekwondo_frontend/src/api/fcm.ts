import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { PostV1FcmFcmInsApiForm } from '../interface/fcm';

const url = 'api/v1/fcm';

export async function postV1FcmFcmInsApi( // fcm token 입력
  data: PostV1FcmFcmInsApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/fcmIns`, data);
  } catch (err: any) {
    return err?.response;
  }
}
