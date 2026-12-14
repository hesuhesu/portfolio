import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { RevenuesListSearchParamType } from '../../page/revenues/interface/list';

const url = 'api/statics/inout';

export async function getRevenuesListMonthlySummaryApi(
  data: RevenuesListSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/monthly-summary`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}
