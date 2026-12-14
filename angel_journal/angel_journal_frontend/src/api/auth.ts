import axios from 'axios';
import { DefaultResType } from '../common/types/response';
import { baseApi, kioBaseApi } from '../common/utils/axiosConfig';
import {
  PostAuthFindPwEmailApiForm,
  PostAuthFindPwPhoneApiForm,
  PostAuthOriginCheckApiForm,
  PutAuthPwApiForm,
} from '../interface/auth';
import { FindIdApiForm } from '../interface/login';

const url = '/api/auth';

// 사용자 등록
export async function postAuthSignUpApi(data: any): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/sign-up`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 로그인
export async function postAuthSignInApi({
  id,
  password,
  logYn,
  mode,
}: {
  id: string;
  password: string;
  logYn: 'Y' | 'N';
  mode?: number;
}): Promise<DefaultResType> {
  try {
    // if (mode === 3) {
    //   return await kioBaseApi.post(
    //     `${url}/sign-in`,
    //     {
    //       id: id,
    //       password: password,
    //       logYn: logYn,
    //     },
    //     {
    //       withCredentials: true,
    //     },
    //   );
    // }
    // return await baseApi.post(
    //   `${url}/sign-in`,
    //   {
    //     id: id,
    //     password: password,
    //     logYn: logYn,
    //   },
    //   {
    //     withCredentials: true,
    //   },
    // );
    return await axios.post(
      '/api/auth/sign-in',
      {
        id: id,
        password: password,
        logYn: logYn,
      },
      {
        withCredentials: true,
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 자동 로그인용
export async function postAuthSignInAutoApi({
  id,
  password,
}: {
  id: string;
  password: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/sign-in/auto`,
      {
        id: id,
        password: password,
      },
      {
        withCredentials: true,
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 토큰 재발급
export async function postAuthReissueApi(): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/reissue`,
      {},
      {
        withCredentials: true,
        headers: {
          skipAuth: true, // 🔸 Authorization 헤더 생략
        },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 기존 천사일지 계정 확인
export async function postAuthOriginCheckApi(
  data: PostAuthOriginCheckApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/origin-check`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 기존 천사일지 학교 확인
export async function getAuthOriginRequireCheckApi(
  schoolOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/origin-require-check?schoolOid=${schoolOid}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 로그인 ID 중복 체크
export async function postAuthIdCheckApi(
  memberId: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/id-check`, {
      memberId: memberId,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 휴대전화로 비밀번호 찾기
export async function postAuthFindPwPhoneApi(
  data: PostAuthFindPwPhoneApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/find-pw/phone`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 이메일 주소로 비밀번호 찾기
export async function postAuthFindPwEmailApi(
  data: PostAuthFindPwEmailApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/find-pw/email`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 휴대전화로 아이디 찾기
export async function postAuthFindIdPhoneApi(
  data: FindIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/find-id/phone`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 이메일 주소로 아이디 찾기
export async function postAuthFindIdEmailApi(
  data: FindIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/find-id/email`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 텍스트 복호화
export async function postAuthDecodeApi(text: string): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/decode`, { text: text });
  } catch (err: any) {
    return err?.response;
  }
}

// 천사방 계정 인증
export async function postAuth1004bangCheckApi({
  id,
  password,
}: {
  id: string;
  password: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/1004bang-check`, {
      id: id,
      password: password,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 비밀번호 변경
export async function putAuthPwApi(
  data: PutAuthPwApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/pw`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 클라이언트용 암호화 key 요청
export async function getAuthEncryptKey(): Promise<DefaultResType<string>> {
  try {
    return await baseApi.get(`${url}/key`);
  } catch (err: any) {
    return err?.response;
  }
}

// 계정 찾기 방법
export async function getAuthAuthWay(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/auth-way`);
  } catch (err: any) {
    return err?.response;
  }
}
