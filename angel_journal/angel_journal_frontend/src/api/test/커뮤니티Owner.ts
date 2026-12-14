import qs from 'qs';

import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * [Owner] 공지사항 수정
 * PUT /api/owner/community/notice/{oid}
 */
export async function putOwnerCommunityNoticeOidApi(
  data: PutOwnerCommunityNoticeOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/owner/community/notice/${data.oid}`,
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
 * [Owner] 공지사항 단일 삭제
 * DELETE /api/owner/community/notice/{oid}
 */
export async function deleteOwnerCommunityNoticeOidApi(
  data: DeleteOwnerCommunityNoticeOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.delete(`/api/owner/community/notice/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * [Owner] 공지사항 생성
 * POST /api/owner/community/notice
 */
export async function postOwnerCommunityNoticeApi(
  data: PostOwnerCommunityNoticeApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/owner/community/notice`,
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
 * [Owner] 공지사항 다중 삭제
 * DELETE /api/owner/community/notice
 */
export async function deleteOwnerCommunityNoticeApi(
  data: DeleteOwnerCommunityNoticeApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  paramsSerializer: (p:any)=>qs.stringify(p,{arrayFormat:'repeat'}),
  
};
 
const res = await baseApi.delete(`/api/owner/community/notice`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * [Owner] QNA 공개/비공개 토글
 * PATCH /api/owner/community/qna/{oid}/flag
 */
export async function patchOwnerCommunityQnaOidFlagApi(
  data: PatchOwnerCommunityQnaOidFlagApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/owner/community/qna/${data.oid}/flag`,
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
 * [Owner] 공지사항 공개/비공개 토글
 * PATCH /api/owner/community/notice/{oid}/flag
 */
export async function patchOwnerCommunityNoticeOidFlagApi(
  data: PatchOwnerCommunityNoticeOidFlagApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/owner/community/notice/${data.oid}/flag`,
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
 * [Owner] QNA 다중 삭제
 * DELETE /api/owner/community/qna
 */
export async function deleteOwnerCommunityQnaApi(
  data: DeleteOwnerCommunityQnaApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  paramsSerializer: (p:any)=>qs.stringify(p,{arrayFormat:'repeat'}),
  
};
 
const res = await baseApi.delete(`/api/owner/community/qna`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * [Owner] QNA 단일 삭제
 * DELETE /api/owner/community/qna/{oid}
 */
export async function deleteOwnerCommunityQnaOidApi(
  data: DeleteOwnerCommunityQnaOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.delete(`/api/owner/community/qna/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PutOwnerCommunityNoticeOidApiForm, DeleteOwnerCommunityNoticeOidApiForm, PostOwnerCommunityNoticeApiForm, DeleteOwnerCommunityNoticeApiForm, PatchOwnerCommunityQnaOidFlagApiForm, PatchOwnerCommunityNoticeOidFlagApiForm, DeleteOwnerCommunityQnaApiForm, DeleteOwnerCommunityQnaOidApiForm } from './interface/커뮤니티Owner';
