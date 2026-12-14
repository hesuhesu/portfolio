import { DefaultResType } from '../../../common/types/response';
import { baseApi } from '../../../common/utils/axiosConfig';
import {
  GetBoardNoticeCreateAuthResult,
  PostBoardNoticeListApiForm,
} from '../../../page/board/announcement/interface';

const url = 'api/board/notice';

// Delete
export async function deleteBoardNoticeNoticesIdApi(
  noticesId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${noticesId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

// Get

export async function getBoardNoticeNoticesIdApi(
  noticesId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${noticesId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

// Post

export async function postBoardNoticeListApi(
  data: PostBoardNoticeListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/list`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getBoardNoticeCreateAuthApi(
  franchiseId: number,
): Promise<DefaultResType<GetBoardNoticeCreateAuthResult>> {
  try {
    return await baseApi.get(`${url}/auth`, { params: { franchiseId } });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postBoardNoticeApi(data: any): Promise<DefaultResType> {
  try {
    return await baseApi.post(url + '/', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function putBoardNoticeNoticesIdApi(
  noticesId: number,
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${noticesId}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}
