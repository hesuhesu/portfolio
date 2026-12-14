
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 학생 목록 조회
 * GET /api/student
 */
export async function getStudentApi(
  data: GetStudentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/student`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학생 등록
 * POST /api/student
 */
export async function postStudentApi(
  data: PostStudentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/student`,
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
 * 학생 삭제
 * DELETE /api/student
 */
export async function deleteStudentApi(
  data: DeleteStudentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.delete(
  `/api/student`,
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
 * 학생 정보 수정
 * PATCH /api/student
 */
export async function patchStudentApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(`/api/student`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학생 삭제 체크
 * POST /api/student/remove-check
 */
export async function postStudentRemoveCheckApi(
  data: PostStudentRemoveCheckApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/student/remove-check`,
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
 * 테이블 내용 엑셀 다운로드
 * GET /api/student/excel
 */
export async function getStudentExcelApi(
  data: GetStudentExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/student/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 엑셀로 학생 추가
 * POST /api/student/excel
 */
export async function postStudentExcelApi(
  data: PostStudentExcelApiForm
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
 
const res = await baseApi.post(`/api/student/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학생 건강상태/주의사항 수정
 * PATCH /api/student/{oid}/health
 */
export async function patchStudentOidHealthApi(
  data: PatchStudentOidHealthApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/student/${data.oid}/health`,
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
 * 학생 전출/취소
 * PATCH /api/student/transfer
 */
export async function patchStudentTransferApi(

): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(`/api/student/transfer`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학생 인원 수 정보 조회
 * GET /api/student/count
 */
export async function getStudentCountApi(
  data: GetStudentCountApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/student/count`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetStudentApiForm, PostStudentApiForm, DeleteStudentApiForm, PatchStudentApiForm, PostStudentRemoveCheckApiForm, GetStudentExcelApiForm, PostStudentExcelApiForm, PatchStudentOidHealthApiForm, PatchStudentTransferApiForm, GetStudentCountApiForm } from './interface/학생';
