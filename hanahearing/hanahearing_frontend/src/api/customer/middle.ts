import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { CustomerMiddleCardSearchParamType } from '../../page/customer/detail/middle/interface';

const url = 'api/customer/middle';

export async function getCustomerMiddleCardApi(
  data: CustomerMiddleCardSearchParamType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}
