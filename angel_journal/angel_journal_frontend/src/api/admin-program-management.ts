import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { PatchAdminProgramManagementApiForm } from '../interface/admin-program-management';

const url = '/api/program-management';

// 학교 별 프로그램 관리 정보 조회(없으면 자동 생성)
export async function getAdminProgramManagementApi(
  schoolOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}?schoolOid=${schoolOid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 프로그램 관리 정보 수정
export async function patchAdminProgramManagementApi(
  data: PatchAdminProgramManagementApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}
