import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'hanahearingFile';

export async function downloadFileApi(
  domain: string,
  key: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${domain}/${key}`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    throw err?.response;
  }
}
