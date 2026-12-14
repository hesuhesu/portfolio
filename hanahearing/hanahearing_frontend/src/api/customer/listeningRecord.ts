import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  CustomerListeningRecordListResponse,
  CustomerListeningRecordRoundDetailResponse,
  GetCustomerListeningRecordApiForm,
} from '../../page/customer/detail/middle/interface/listeningRecord';

const url = 'api/customer';

/** 고객 청취기록 목록 */
export async function getCustomerCustomerIdListeningRecordsApi(
  customerId: number,
  params: GetCustomerListeningRecordApiForm,
): Promise<DefaultResType<CustomerListeningRecordListResponse>> {
  try {
    return await baseApi.get(`${url}/${customerId}/listening-records`, {
      params,
    });
  } catch (err: any) {
    throw err?.response;
  }
}

/** 고객 청취기록 회차 상세 */
export async function getCustomerCustomerIdListeningRecordsRoundEmaRoundIdApi(
  customerId: number,
  emaRoundId: number,
): Promise<DefaultResType<CustomerListeningRecordRoundDetailResponse>> {
  try {
    return await baseApi.get(
      `${url}/${customerId}/listening-records/round/${emaRoundId}`,
    );
  } catch (err: any) {
    throw err?.response;
  }
}
