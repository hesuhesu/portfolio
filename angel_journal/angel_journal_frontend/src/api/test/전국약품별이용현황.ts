
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 전국 약품별 이용현황 조회
 * GET /api/owner/medicine/search
 */
export async function getOwnerMedicineSearchApi(
  data: GetOwnerMedicineSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/medicine/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 약품별 이용현황 엑셀 다운로드
 * GET /api/owner/medicine/excel-download
 */
export async function getOwnerMedicineExcelDownloadApi(
  data: GetOwnerMedicineExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/medicine/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetOwnerMedicineSearchApiForm, GetOwnerMedicineExcelDownloadApiForm } from './interface/전국약품별이용현황';
