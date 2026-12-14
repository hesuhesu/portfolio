import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { PostSystemSettingApiForm } from '../../page/setup/interface/main';

const url = 'api/systemSetting';

export async function getSystemSettingApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function postSystemSettingApi(
  data: PostSystemSettingApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}
