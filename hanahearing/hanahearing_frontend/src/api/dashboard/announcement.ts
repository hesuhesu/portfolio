import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { PostDrawerNoticeListApiForm } from '../../page/dashboard/drawer/announcement/interface';

const url = 'api/board/notice';

export async function postDrawerNoticeListApi(
  data: PostDrawerNoticeListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/list`, data);
  } catch (err: any) {
    return err?.response;
  }
}
