
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 병원이송현황 목록 조회
 * GET /api/usage-status/student/hospital-transfer
 */
export async function getUsageStatusStudentHospitalTransferApi(
  data: GetUsageStatusStudentHospitalTransferApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/usage-status/student/hospital-transfer`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 병원이송 기록 내용 생성/업데이트
 * POST /api/usage-status/student/hospital-transfer
 */
export async function postUsageStatusStudentHospitalTransferApi(
  data: PostUsageStatusStudentHospitalTransferApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/usage-status/student/hospital-transfer`,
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
 * 건상상담 이용현황 목록 조회
 * GET /api/usage-status/student/health-consultation
 */
export async function getUsageStatusStudentHealthConsultationApi(
  data: GetUsageStatusStudentHealthConsultationApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/usage-status/student/health-consultation`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 건상상담 및 상담카드 내용 생성/업데이트
 * POST /api/usage-status/student/health-consultation
 */
export async function postUsageStatusStudentHealthConsultationApi(
  data: PostUsageStatusStudentHealthConsultationApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/usage-status/student/health-consultation`,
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
 * 병원이송현황 데이터 조회
 * GET /api/usage-status/student/hospital-transfer/{oid}
 */
export async function getUsageStatusStudentHospitalTransferOidApi(
  data: GetUsageStatusStudentHospitalTransferOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/usage-status/student/hospital-transfer/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 병원이송 기록 내용 엑셀 다운로드
 * GET /api/usage-status/student/hospital-transfer/{oid}/excel
 */
export async function getUsageStatusStudentHospitalTransferOidExcelApi(
  data: GetUsageStatusStudentHospitalTransferOidExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/usage-status/student/hospital-transfer/${data.oid}/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 병원이송현황 목록 엑셀 다운로드
 * GET /api/usage-status/student/hospital-transfer/excel
 */
export async function getUsageStatusStudentHospitalTransferExcelApi(
  data: GetUsageStatusStudentHospitalTransferExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/usage-status/student/hospital-transfer/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 다빈도 이용학생 목록 조회
 * GET /api/usage-status/student/high-frequency
 */
export async function getUsageStatusStudentHighFrequencyApi(
  data: GetUsageStatusStudentHighFrequencyApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/usage-status/student/high-frequency`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 다빈도 이용학생 목록 엑셀 다운로드
 * GET /api/usage-status/student/high-frequency/excel
 */
export async function getUsageStatusStudentHighFrequencyExcelApi(
  data: GetUsageStatusStudentHighFrequencyExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/usage-status/student/high-frequency/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 건강상담 카드 데이터 조회
 * GET /api/usage-status/student/health-consultation/{oid}
 */
export async function getUsageStatusStudentHealthConsultationOidApi(
  data: GetUsageStatusStudentHealthConsultationOidApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/usage-status/student/health-consultation/${data.oid}`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 건상상담 및 상담카드 내용 엑셀 다운로드
 * GET /api/usage-status/student/health-consultation/{oid}/excel
 */
export async function getUsageStatusStudentHealthConsultationOidExcelApi(
  data: GetUsageStatusStudentHealthConsultationOidExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.get(`/api/usage-status/student/health-consultation/${data.oid}/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 건상상담 이용현황 목록 엑셀 다운로드
 * GET /api/usage-status/student/health-consultation/excel
 */
export async function getUsageStatusStudentHealthConsultationExcelApi(
  data: GetUsageStatusStudentHealthConsultationExcelApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/usage-status/student/health-consultation/excel`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetUsageStatusStudentHospitalTransferApiForm, PostUsageStatusStudentHospitalTransferApiForm, GetUsageStatusStudentHealthConsultationApiForm, PostUsageStatusStudentHealthConsultationApiForm, GetUsageStatusStudentHospitalTransferOidApiForm, GetUsageStatusStudentHospitalTransferOidExcelApiForm, GetUsageStatusStudentHospitalTransferExcelApiForm, GetUsageStatusStudentHighFrequencyApiForm, GetUsageStatusStudentHighFrequencyExcelApiForm, GetUsageStatusStudentHealthConsultationOidApiForm, GetUsageStatusStudentHealthConsultationOidExcelApiForm, GetUsageStatusStudentHealthConsultationExcelApiForm } from './interface/이용현황';
