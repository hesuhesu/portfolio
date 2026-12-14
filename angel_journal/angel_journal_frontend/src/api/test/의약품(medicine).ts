import qs from 'qs';

import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 등록된 학교 약품 목록 조회
 * GET /api/medicine
 */
export async function getMedicineApi(
  data: GetMedicineApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/medicine`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 의약품 사용 등록
 * POST /api/medicine
 */
export async function postMedicineApi(
  data: PostMedicineApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/medicine`,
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
 * 등록된 의약품 삭제
 * DELETE /api/medicine
 */
export async function deleteMedicineApi(
  data: DeleteMedicineApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  paramsSerializer: (p:any)=>qs.stringify(p,{arrayFormat:'repeat'}),
  
};
 
const res = await baseApi.delete(`/api/medicine`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 의약품 재고 현황
 * GET /api/medicine/stock
 */
export async function getMedicineStockApi(
  data: GetMedicineStockApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/medicine/stock`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 의약품 재고 정보 수정
 * POST /api/medicine/stock
 */
export async function postMedicineStockApi(
  data: PostMedicineStockApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/medicine/stock`,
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
 * 구매/재고보정 목록 삭제
 * DELETE /api/medicine/stock
 */
export async function deleteMedicineStockApi(
  data: DeleteMedicineStockApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  paramsSerializer: (p:any)=>qs.stringify(p,{arrayFormat:'repeat'}),
  
};
 
const res = await baseApi.delete(`/api/medicine/stock`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 의약품 등록 요청 목록 조회
 * GET /api/medicine/request
 */
export async function getMedicineRequestApi(
  data: GetMedicineRequestApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/medicine/request`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 의약품 등록 요청 생성
 * POST /api/medicine/request
 */
export async function postMedicineRequestApi(
  data: PostMedicineRequestApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/medicine/request`,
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
 * 약품 단일 상세 정보
 * GET /api/medicine/{oid}
 */
export async function getMedicineOidApi(
  data: GetMedicineOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/medicine/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 의약품 수정
 * PATCH /api/medicine/{oid}
 */
export async function patchMedicineOidApi(
  data: PatchMedicineOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/medicine/${data.oid}`,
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
 * 의약품 사용 내역
 * GET /api/medicine/{oid}/history
 */
export async function getMedicineOidHistoryApi(
  data: GetMedicineOidHistoryApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/medicine/${data.oid}/history`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 재고 현황 엑셀 다운로드
 * GET /api/medicine/stock/excel
 */
export async function getMedicineStockExcelApi(
  data: GetMedicineStockExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/medicine/stock/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 의약품 구매/재고보정 목록
 * GET /api/medicine/stock/correction-list
 */
export async function getMedicineStockCorrectionListApi(
  data: GetMedicineStockCorrectionListApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/medicine/stock/correction-list`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 전체 의약품 목록(천사방)
 * GET /api/medicine/list
 */
export async function getMedicineListApi(
  data: GetMedicineListApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/medicine/list`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 천사방 약품 상세 조회
 * GET /api/medicine/bang/{oid}
 */
export async function getMedicineBangOidApi(
  data: GetMedicineBangOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/medicine/bang/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetMedicineApiForm, PostMedicineApiForm, DeleteMedicineApiForm, GetMedicineStockApiForm, PostMedicineStockApiForm, DeleteMedicineStockApiForm, GetMedicineRequestApiForm, PostMedicineRequestApiForm, GetMedicineOidApiForm, PatchMedicineOidApiForm, GetMedicineOidHistoryApiForm, GetMedicineStockExcelApiForm, GetMedicineStockCorrectionListApiForm, GetMedicineListApiForm, GetMedicineBangOidApiForm } from './interface/의약품(medicine)';
