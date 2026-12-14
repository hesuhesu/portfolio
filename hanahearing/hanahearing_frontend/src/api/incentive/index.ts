import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  GetIncentiveApiForm,
  GetIncentiveTotalApiForm,
} from '../../page/incentive/main/interface';

const url = 'api/incentive';

export async function getIncentiveApi(
  data: GetIncentiveApiForm,
): Promise<DefaultResType> {
  // 인센티브 검색
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getIncentiveTotalApi(
  data: GetIncentiveTotalApiForm,
): Promise<DefaultResType> {
  // 인센티브 금액
  try {
    return await baseApi.get(`${url}/total`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}
