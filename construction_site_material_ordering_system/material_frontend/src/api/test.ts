import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = '/test';

/**
 * 테스트 용 계정 삭제 컨트롤러
 * DELETE /test
 */
export async function deleteTestApi(): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}`);
  } catch (err: any) {
    return err?.response;
  }
}
