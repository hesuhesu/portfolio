
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 도메인별 파일 목록 조회
 * GET /api/file
 */
export async function getFileApi(
  data: GetFileApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/file`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 도메인별 파일 업로드
 * POST /api/file
 */
export async function postFileApi(
  data: PostFileApiForm
): Promise<DefaultResType> {
  try {
    
    const formData = new FormData();
    Object.entries(data || {}).forEach(([k,v]) => {
      if (Array.isArray(v)) {
        v.forEach(val => {
          if (typeof val === 'object' && !(val instanceof File) && !(val instanceof Blob)) {
            formData.append(k, JSON.stringify(val));
          } else {
            formData.append(k, val as any);
          }
        });
      } else if (v !== undefined && v !== null) {
        if (typeof v === 'object' && !(v instanceof File) && !(v instanceof Blob)) {
          formData.append(k, JSON.stringify(v));
        } else {
          formData.append(k, v as any);
        }
      }
    });
    

   const queryConfig = {
  
  
  headers: { 'Content-Type': 'multipart/form-data' },
};
 
const res = await baseApi.post(`/api/file`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 도메인별 파일 삭제
 * DELETE /api/file
 */
export async function deleteFileApi(
  data: DeleteFileApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.delete(`/api/file`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 도메인별 파일 수정
 * PATCH /api/file
 */
export async function patchFileApi(
  data: PatchFileApiForm
): Promise<DefaultResType> {
  try {
    
    const formData = new FormData();
    Object.entries(data || {}).forEach(([k,v]) => {
      if (Array.isArray(v)) {
        v.forEach(val => {
          if (typeof val === 'object' && !(val instanceof File) && !(val instanceof Blob)) {
            formData.append(k, JSON.stringify(val));
          } else {
            formData.append(k, val as any);
          }
        });
      } else if (v !== undefined && v !== null) {
        if (typeof v === 'object' && !(v instanceof File) && !(v instanceof Blob)) {
          formData.append(k, JSON.stringify(v));
        } else {
          formData.append(k, v as any);
        }
      }
    });
    

   const queryConfig = {
  
  
  headers: { 'Content-Type': 'multipart/form-data' },
};
 
const res = await baseApi.patch(`/api/file`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 파일 양식(엑셀) 다운로드
 * GET /api/file/template
 */
export async function getFileTemplateApi(
  data: GetFileTemplateApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/file/template`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 도메인별 파일 다운로드 (단일)
 * GET /api/file/download/{oid}
 */
export async function getFileDownloadOidApi(
  data: GetFileDownloadOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/file/download/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 공통 양식 다운로드
 * GET /api/file/common
 */
export async function getFileCommonApi(
  data: GetFileCommonApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/file/common`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetFileApiForm, PostFileApiForm, DeleteFileApiForm, PatchFileApiForm, GetFileTemplateApiForm, GetFileDownloadOidApiForm, GetFileCommonApiForm } from './interface/파일';
