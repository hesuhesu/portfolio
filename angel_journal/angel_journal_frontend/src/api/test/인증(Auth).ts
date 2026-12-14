
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 비밀번호 변경
 * PUT /api/auth/pw
 */
export async function putAuthPwApi(
  data: PutAuthPwApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/auth/pw`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 사용자 등록
 * POST /api/auth/sign-up
 */
export async function postAuthSignUpApi(
  data: PostAuthSignUpApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/auth/sign-up`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 로그인
 * POST /api/auth/sign-in
 */
export async function postAuthSignInApi(
  data: PostAuthSignInApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/auth/sign-in`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 토큰 재발급
 * POST /api/auth/reissue
 */
export async function postAuthReissueApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(`/api/auth/reissue`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 기존 천사일지 계정 확인
 * POST /api/auth/origin-check
 */
export async function postAuthOriginCheckApi(
  data: PostAuthOriginCheckApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/auth/origin-check`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 로그인 ID 중복 체크
 * POST /api/auth/id-check
 */
export async function postAuthIdCheckApi(
  data: PostAuthIdCheckApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(`/api/auth/id-check`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 휴대전화로 비밀번호 찾기
 * POST /api/auth/find-pw/phone
 */
export async function postAuthFindPwPhoneApi(
  data: PostAuthFindPwPhoneApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/auth/find-pw/phone`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 이메일 주소로 비밀번호 찾기
 * POST /api/auth/find-pw/email
 */
export async function postAuthFindPwEmailApi(
  data: PostAuthFindPwEmailApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/auth/find-pw/email`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 휴대전화로 아이디 찾기
 * POST /api/auth/find-id/phone
 */
export async function postAuthFindIdPhoneApi(
  data: PostAuthFindIdPhoneApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/auth/find-id/phone`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 이메일 주소로 아이디 찾기
 * POST /api/auth/find-id/email
 */
export async function postAuthFindIdEmailApi(
  data: PostAuthFindIdEmailApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/auth/find-id/email`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 텍스트 복호화( body: {text: 문자열} )
 * POST /api/auth/decode
 */
export async function postAuthDecodeApi(
  data: PostAuthDecodeApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/auth/decode`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 천사방 계정 인증
 * POST /api/auth/1004bang-check
 */
export async function postAuth1004bangCheckApi(
  data: PostAuth1004bangCheckApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/auth/1004bang-check`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 천사일지 계정 인증 필요 여부 확인
 * GET /api/auth/origin-require-check
 */
export async function getAuthOriginRequireCheckApi(
  data: GetAuthOriginRequireCheckApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/auth/origin-require-check`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 클라이언트용 암호화 key 요청
 * GET /api/auth/key
 */
export async function getAuthKeyApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/auth/key`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 계정 찾기 방법 조회
 * GET /api/auth/auth-way
 */
export async function getAuthAuthWayApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/auth/auth-way`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PutAuthPwApiForm, PostAuthSignUpApiForm, PostAuthSignInApiForm, PostAuthReissueApiForm, PostAuthOriginCheckApiForm, PostAuthIdCheckApiForm, PostAuthFindPwPhoneApiForm, PostAuthFindPwEmailApiForm, PostAuthFindIdPhoneApiForm, PostAuthFindIdEmailApiForm, PostAuthDecodeApiForm, PostAuth1004bangCheckApiForm, GetAuthOriginRequireCheckApiForm, GetAuthKeyApiForm, GetAuthAuthWayApiForm } from './interface/인증(Auth)';
