import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  GetHqProcessHistoryApiForm,
  PostHqProcessHistoryApiForm,
} from '../../page/hq_processing/main/interface';

const url = 'api/hqProcessHistory';

export async function getHqProcessHistoryApi(
  data: GetHqProcessHistoryApiForm,
): Promise<DefaultResType> {
  // 본부 처리 내역 검색
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postHqProcessHistoryApi(
  data: PostHqProcessHistoryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}
