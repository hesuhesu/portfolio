import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { GetRepairFranchiseIdListApiForm } from '../../page/repair/interface/management';

const url = 'api/repair';

export async function getRepairFranchiseIdListApi(
  data: GetRepairFranchiseIdListApiForm,
): Promise<DefaultResType> {
  return await baseApi.get(`${url}`, {
    params: data,
  });
}
export async function getRepairIdApi(
  repairId: number,
): Promise<DefaultResType> {
  return await baseApi.get(`${url}/${repairId}`, {});
}
