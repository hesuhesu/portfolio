
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * oid로 보건실 이용 확인증 조회(상세)
 * GET /api/health-room-pass/{oid}
 */
export async function getHealthRoomPassOidApi(
  data: GetHealthRoomPassOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/health-room-pass/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 보건실 이용 확인증 내용 수정
 * PUT /api/health-room-pass/{oid}
 */
export async function putHealthRoomPassOidApi(
  data: PutHealthRoomPassOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/health-room-pass/${data.oid}`,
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
 * diaryLogOid로 보건실 이용 확인증 조회(상세)
 * GET /api/health-room-pass
 */
export async function getHealthRoomPassApi(
  data: GetHealthRoomPassApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/health-room-pass`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 보건실 이용 확인증 생성
 * POST /api/health-room-pass
 */
export async function postHealthRoomPassApi(
  data: PostHealthRoomPassApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/health-room-pass`,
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

import { GetHealthRoomPassOidApiForm, PutHealthRoomPassOidApiForm, GetHealthRoomPassApiForm, PostHealthRoomPassApiForm } from './interface/health-room-pass-controller';
