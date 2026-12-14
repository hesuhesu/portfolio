
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 이메일 인증코드 확인
 * POST /api/email-verification
 */
export async function postEmailVerificationApi(
  data: PostEmailVerificationApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/email-verification`,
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
 * 이메일 인증 코드 요청
 * POST /api/email-verification/code
 */
export async function postEmailVerificationCodeApi(
  data: PostEmailVerificationCodeApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/email-verification/code`,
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

import { PostEmailVerificationApiForm, PostEmailVerificationCodeApiForm } from './interface/이메일인증';
