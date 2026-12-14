import { DefaultResType } from '../../../common/types/response';
import { baseApi } from '../../../common/utils/axiosConfig';
import { PostBoardNoticeListApiForm } from '../../../page/board/announcement/interface';

const url = 'api/board/resource';

// Delete
export async function deleteBoardResourceResourcesIdApi(
  resourcesId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${resourcesId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

// Get

export async function getBoardResourceResourcesIdApi(
  resourcesId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${resourcesId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

// Post

export async function postBoardResourceListApi(
  data: PostBoardNoticeListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/list`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postBoardResourceApi(data: any): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function putBoardResourceResourcesIdApi(
  resourcesId: number,
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${resourcesId}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}
