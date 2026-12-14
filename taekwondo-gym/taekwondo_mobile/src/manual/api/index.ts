import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { PostV1AuthJoinApiForm } from '../../interface/master_management';

const url = 'api';

// 맨 뒤에 Api 를 붙여 구분짓고, 맨 앞 글자는 소문자
export async function testApi( // get 요청일 시
  data: PostV1AuthJoinApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/test`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// get 제외 post, delete, put 등
export async function test2Api(
  data: PostV1AuthJoinApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/test/2`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// multipart/form-data
export async function test3Api(
  data: PostV1AuthJoinApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/test/3`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// image 불러오기
export async function test4Api(data: PostV1AuthJoinApiForm): Promise<Blob> {
  try {
    const res = await baseApi.get(`${url}/test/4`, {
      params: data,
      responseType: 'arraybuffer', // arraybuffer로 받기
    });
    const contentType =
      res.headers['content-type']?.split(';')[0] || 'image/jpeg';
    const blob = new Blob([res.data], { type: contentType });
    return blob;
  } catch (err: any) {
    console.error('이미지 로딩 실패:', err);
    throw err;
  }
}
