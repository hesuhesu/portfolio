
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 지역별 보건실 이용현황 조회
 * GET /api/owner/room/search
 */
export async function getOwnerRoomSearchApi(
  data: GetOwnerRoomSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/room/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 보건실 이용현황 엑셀 다운로드
 * GET /api/owner/room/excel-download
 */
export async function getOwnerRoomExcelDownloadApi(
  data: GetOwnerRoomExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/room/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetOwnerRoomSearchApiForm, GetOwnerRoomExcelDownloadApiForm } from './interface/지역별보건실이용현황';
