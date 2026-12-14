import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { GetMainAllApiForm, GetMainUserApiForm } from '../interface/main';

const url = '/api/main';

// 메인페이지 유저 검색
export async function getMainUserApi(
  data: GetMainUserApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/user`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 메인페이지 종합 데이터 조회 (지속 수정 중)
export async function getMainAllApi(
  data: GetMainAllApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/all`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}
