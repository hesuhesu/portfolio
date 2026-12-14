import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetUsageStatusStudentHealthConsultationApiForm,
  GetUsageStatusStudentHealthConsultationExcelApiForm,
  GetUsageStatusStudentHighFrequencyApiForm,
  GetUsageStatusStudentHighFrequencyExcelApiForm,
  GetUsageStatusStudentHospitalTransferApiForm,
  GetUsageStatusStudentHospitalTransferExcelApiForm,
  PostUsageStatusStudentHealthConsultationApiForm,
  PostUsageStatusStudentHospitalTransferApiForm,
} from '../interface/usage-status';

const url = '/api/usage-status/student';

// 병원이송현황 목록 조회
export async function getUsageStatusStudentHospitalTransferApi(
  data: GetUsageStatusStudentHospitalTransferApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/hospital-transfer`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 건강상담 이용현황 목록 조회
export async function getUsageStatusStudentHealthConsultationApi(
  data: GetUsageStatusStudentHealthConsultationApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/health-consultation`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 병원이송현황 데이터 조회
export async function getUsageStatusStudentHospitalTransferOidApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/hospital-transfer/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 병원이송 기록 내용 엑셀 다운로드
export async function getUsageStatusStudentHospitalTransferOidExcelApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/hospital-transfer/${oid}/excel`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 병원이송현황 목록 엑셀 다운로드
export async function getUsageStatusStudentHospitalTransferExcelApi(
  data: GetUsageStatusStudentHospitalTransferExcelApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/hospital-transfer/excel`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 다빈도 이용학생 목록 조회
export async function getUsageStatusStudentHighFrequencyApi(
  data: GetUsageStatusStudentHighFrequencyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/high-frequency`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 다빈도 이용학생 목록 엑셀 다운로드
export async function getUsageStatusStudentHighFrequencyExcelApi(
  data: GetUsageStatusStudentHighFrequencyExcelApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/high-frequency/excel`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 건강상담 카드 데이터 조회
export async function getUsageStatusStudentHealthConsultationOidApi(
  oid: number | null,
  modify: boolean | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/health-consultation/${oid}?modify=${modify}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 건강상담 및 상담카드 내용 엑셀 다운로드
export async function getUsageStatusStudentHealthConsultationOidExcelApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/health-consultation/${oid}/excel`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 건강상담 이용현황 목록 엑셀 다운로드
export async function getUsageStatusStudentHealthConsultationExcelApi(
  data: GetUsageStatusStudentHealthConsultationExcelApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/health-consultation/excel`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 병원이송 기록 내용 생성/업데이트
export async function postUsageStatusStudentHospitalTransferApi(
  data: PostUsageStatusStudentHospitalTransferApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/hospital-transfer`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 건강상담 및 상담카드 내용 생성/업데이트
export async function postUsageStatusStudentHealthConsultationApi(
  data: PostUsageStatusStudentHealthConsultationApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/health-consultation`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 건강상담 카드 최근 저장 데이터 조회
export async function getUsageStatusStudentHealthConsultationLastApi(
  diaryLogOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/health-consultation/last?diaryLogOid=${diaryLogOid}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}
