import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { RevenuesMonthSearchParamType } from '../../page/revenues/interface/month';

const url = 'api/statics/inout';

export async function getRevenuesMonthFilteredApi(
  data: RevenuesMonthSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/filtered`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}
