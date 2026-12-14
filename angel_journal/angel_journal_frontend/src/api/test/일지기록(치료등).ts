
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 처치 및 처방 목록/단일 조회
 * GET /api/diary-log
 */
export async function getDiaryLogApi(
  data: GetDiaryLogApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/diary-log`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 로그 일지(처기 기록) 생성/수정
 * POST /api/diary-log
 */
export async function postDiaryLogApi(
  data: PostDiaryLogApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/diary-log`,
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
 * 일지 기록 삭제 처리
 * PATCH /api/diary-log
 */
export async function patchDiaryLogApi(
  data: PatchDiaryLogApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.patch(
  `/api/diary-log`,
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
 * 타사 보건일지 이관
 * POST /api/diary-log/transfer
 */
export async function postDiaryLogTransferApi(
  data: PostDiaryLogTransferApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/diary-log/transfer`,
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
 * 일지 실행 취소
 * POST /api/diary-log/rollback
 */
export async function postDiaryLogRollbackApi(
  data: PostDiaryLogRollbackApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/diary-log/rollback`,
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
 * 일지 기록 복사/이동
 * POST /api/diary-log/move
 */
export async function postDiaryLogMoveApi(
  data: PostDiaryLogMoveApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/diary-log/move`,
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
 * 보건이용기록 처방/처방 복사
 * POST /api/diary-log/history/copy
 */
export async function postDiaryLogHistoryCopyApi(
  data: PostDiaryLogHistoryCopyApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/diary-log/history/copy`,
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
 * 보건실 이용 현황 목록 조회
 * GET /api/diary-log/status
 */
export async function getDiaryLogStatusApi(
  data: GetDiaryLogStatusApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/diary-log/status`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 보건실 이용현황 엑셀 다운로드
 * GET /api/diary-log/status/excel
 */
export async function getDiaryLogStatusExcelApi(
  data: GetDiaryLogStatusExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/diary-log/status/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 과거 치료 기록 조회
 * GET /api/diary-log/history
 */
export async function getDiaryLogHistoryApi(
  data: GetDiaryLogHistoryApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/diary-log/history`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 과거 치료 기록 행 번호(실제 처치 및 처방의 몇 번째 행 인지) 조회
 * GET /api/diary-log/history/order-no
 */
export async function getDiaryLogHistoryOrderNoApi(
  data: GetDiaryLogHistoryOrderNoApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/diary-log/history/order-no`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 보건이용기록 엑셀 다운로드
 * GET /api/diary-log/history/excel
 */
export async function getDiaryLogHistoryExcelApi(
  data: GetDiaryLogHistoryExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/diary-log/history/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 메인일지기록 엑셀 다운로드
 * GET /api/diary-log/excel
 */
export async function getDiaryLogExcelApi(
  data: GetDiaryLogExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/diary-log/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetDiaryLogApiForm, PostDiaryLogApiForm, PatchDiaryLogApiForm, PostDiaryLogTransferApiForm, PostDiaryLogRollbackApiForm, PostDiaryLogMoveApiForm, PostDiaryLogHistoryCopyApiForm, GetDiaryLogStatusApiForm, GetDiaryLogStatusExcelApiForm, GetDiaryLogHistoryApiForm, GetDiaryLogHistoryOrderNoApiForm, GetDiaryLogHistoryExcelApiForm, GetDiaryLogExcelApiForm } from './interface/일지기록(치료등)';
