
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 댓글 수정
 * PUT /api/community/reply/{oid}
 */
export async function putCommunityReplyOidApi(
  data: PutCommunityReplyOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/community/reply/${data.oid}`,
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
 * 댓글 삭제
 * DELETE /api/community/reply/{oid}
 */
export async function deleteCommunityReplyOidApi(
  data: DeleteCommunityReplyOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.delete(`/api/community/reply/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * QnA 상세 조회
 * GET /api/community/qna/{oid}
 */
export async function getCommunityQnaOidApi(
  data: GetCommunityQnaOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/community/qna/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * QnA 수정
 * PUT /api/community/qna/{oid}
 */
export async function putCommunityQnaOidApi(
  data: PutCommunityQnaOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/community/qna/${data.oid}`,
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
 * 댓글 생성
 * POST /api/community/{comId}/reply
 */
export async function postCommunityComIdReplyApi(
  data: PostCommunityComIdReplyApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/community/${data.comId}/reply`,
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
 * 최근 QnA 5개 조회
 * GET /api/community/qna
 */
export async function getCommunityQnaApi(
  data: GetCommunityQnaApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/community/qna`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * QnA 생성
 * POST /api/community/qna
 */
export async function postCommunityQnaApi(
  data: PostCommunityQnaApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/community/qna`,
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
 * QnA 목록 조회
 * GET /api/community/qna/list
 */
export async function getCommunityQnaListApi(
  data: GetCommunityQnaListApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/community/qna/list`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 공지사항 상세 조회
 * GET /api/community/notice/{oid}
 */
export async function getCommunityNoticeOidApi(
  data: GetCommunityNoticeOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/community/notice/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 공지사항 목록 조회
 * GET /api/community/notice/list
 */
export async function getCommunityNoticeListApi(
  data: GetCommunityNoticeListApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/community/notice/list`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PutCommunityReplyOidApiForm, DeleteCommunityReplyOidApiForm, GetCommunityQnaOidApiForm, PutCommunityQnaOidApiForm, PostCommunityComIdReplyApiForm, GetCommunityQnaApiForm, PostCommunityQnaApiForm, GetCommunityQnaListApiForm, GetCommunityNoticeOidApiForm, GetCommunityNoticeListApiForm } from './interface/커뮤니티';
