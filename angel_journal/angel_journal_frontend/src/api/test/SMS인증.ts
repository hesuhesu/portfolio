
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * SMS 인증번호 확인
 * POST /api/sms-verification
 */
export async function postSmsVerificationApi(
  data: PostSmsVerificationApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/sms-verification`,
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
 * SMS 인증번호 요청
 * POST /api/sms-verification/code
 */
export async function postSmsVerificationCodeApi(
  data: PostSmsVerificationCodeApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/sms-verification/code`,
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

import { PostSmsVerificationApiForm, PostSmsVerificationCodeApiForm } from './interface/SMS인증';
