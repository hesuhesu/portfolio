import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  DeleteStatisticsAllManualInputApiForm,
  GetStatisticsAllSearchApiForm,
  GetStatisticsCategorySearchApiForm,
  GetStatisticsEventApiForm,
  GetStatisticsGradeSearchApiForm,
  GetStatisticsHospitalSearchApiForm,
  GetStatisticsWaitSearchApiForm,
  PutStatisticsAllManualInputApiForm,
} from '../interface/statistics';

const url = '/api/statistics';

export async function deleteStatisticsAllManualInputApi(
  data: DeleteStatisticsAllManualInputApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/all/manual-input`, {
      data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 전체 계통 통계 검색
export async function getStatisticsAllSearchApi(
  data: GetStatisticsAllSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/all/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 전체 계통 집계 엑셀 다운로드
export async function getStatisticsAllExcelDownloadApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/all/excel-download`, {
      params: data,
      responseType: 'arraybuffer', // ✅ 핵심 포인트
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 통계 데이터 수기입력 수정
export async function putStatisticsAllManualInputApi(
  data: PutStatisticsAllManualInputApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/all/manual-input`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 대기 기록 다중 삭제
export async function deleteStatisticsWaitApi(
  waitOids: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/wait`, {
      data: { waitOids },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 대기 현황 조회
export async function getStatisticsWaitSearchApi(
  data: GetStatisticsWaitSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/wait/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 병원 이송 통계 조회
export async function getStatisticsHospitalSearchApi(
  data: GetStatisticsHospitalSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/hospital/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 행사 통계 조회
export async function getStatisticsEventApi(
  data: GetStatisticsEventApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/event`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 증상 계통별 통계 조회
export async function getStatisticsCategorySearchApi(
  data: GetStatisticsCategorySearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/category/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학년/반/월별 통계 조회
export async function getStatisticsGradeSearchApi(
  data: GetStatisticsGradeSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/grade/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학년 반 월별 집계 엑셀 다운로드
export async function getStatisticsGradeExcelDownloadApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/grade/excel-download`, {
      params: data,
      responseType: 'arraybuffer', // ✅ 핵심 포인트
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 병원이송/건강상담 집계 엑셀 다운로드
export async function getStatisticsHospitalExcelDownloadApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/hospital/excel-download`, {
      params: data,
      responseType: 'arraybuffer', // ✅ 핵심 포인트
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 질환(병명)별 집계 엑셀 다운로드
export async function getStatisticsCategoryExcelDownloadApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/category/excel-download`, {
      params: data,
      responseType: 'arraybuffer', // ✅ 핵심 포인트
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 행사 검색 엑셀 다운로드
export async function getStatisticsEventExcelDownloadApi(
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/event/excel-download`, {
      params: data,
      responseType: 'arraybuffer', // ✅ 핵심 포인트
    });
  } catch (err: any) {
    return err?.response;
  }
}
