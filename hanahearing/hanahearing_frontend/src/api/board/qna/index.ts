import { DefaultResType } from '../../../common/types/response';
import { baseApi } from '../../../common/utils/axiosConfig';
import { QnAListApiForm } from '../../../page/board/qna/interface';

const url = 'api/board/inquiry';

// Post
export async function QnAListApi(
  data: QnAListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// Delete
export async function deleteQnAIdApi(
  noticesId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${noticesId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}
export async function deleteQnACommentIdApi(
  inquiryCommentId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/comment/${inquiryCommentId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

// Get

export async function getQnAIdApi(noticesId: number): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${noticesId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function postBoardQnAApi(data: any): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postBoardQnACommentApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url + '/comment', data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putQnAIdApi(
  inquiryId: number,
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${inquiryId}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function putQnACommentIdApi(
  inquiryId: number,
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/comment/${inquiryId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}
