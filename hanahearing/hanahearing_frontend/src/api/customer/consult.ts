import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { InquiryReqType } from '../../page/customer/detail/middle/interface';

const url = 'api/customer/consult';

export async function getCustomerConsultApi(
  data: InquiryReqType,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    throw err?.response;
  }
}
