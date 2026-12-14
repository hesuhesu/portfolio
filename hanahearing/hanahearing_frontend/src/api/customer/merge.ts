import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/customer/merge';

export async function getCustomerMergeFranchiseIdApi(
  data: any,
): Promise<DefaultResType> {
  // 중복 고객 조회
  try {
    return await baseApi.get(`${url}/${data?.franchiseId}`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postCustomerMergeApi(
  representativeId: number | null,
  list: number[],
): Promise<DefaultResType> {
  // 중복 고객 병합
  try {
    return await baseApi.post(
      `${url}?representativeId=${representativeId}`,
      list,
    );
  } catch (err: any) {
    return err?.response;
  }
}
