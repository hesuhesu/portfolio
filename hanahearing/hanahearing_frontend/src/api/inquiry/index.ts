import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { InquiryType } from '../../page/customer/detail/middle/interface';

const url = 'api/customer/consult';

export async function postInquiryApi(
  customerId: string,
  data: InquiryType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${customerId}`, data);
  } catch (err: any) {
    throw err?.response;
  }
}
