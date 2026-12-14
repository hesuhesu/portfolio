import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetOwnerSymptomExcelDownloadApiForm,
  GetOwnerSymptomSearchApiForm,
  GetOwnerSymptomTop10ByCategoryApiForm,
  GetOwnerSymptomTop10ByRegionApiForm,
  GetOwnerSymptomTop10ByTargetCategoryApiForm,
} from '../interface/owner-symptom';

const url = '/api/owner/symptom';

// 증상 Top 10 조회 - 특정 학교급 + 특정 카테고리
export async function getOwnerSymptomTop10ByTargetCategoryApi(
  data: GetOwnerSymptomTop10ByTargetCategoryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/top10-by-target-category`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 증상 Top 10 조회 - 특정 학교급 + 특정 카테고리 엑셀 다운로드
export async function getOwnerSymptomTop10ByTargetCategoryExcelDownloadApi(
  data: GetOwnerSymptomTop10ByTargetCategoryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/top10-by-target-category/excel-download`, {
      params: data,
      responseType: 'arraybuffer',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 증상 Top 10 조회 - 특정 지역
export async function getOwnerSymptomTop10ByRegionApi(
  data: GetOwnerSymptomTop10ByRegionApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/top10-by-region`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 증상 Top 10 조회 - 특정 지역 엑셀 다운로드
export async function getOwnerSymptomTop10ByRegionExcelDownloadApi(
  data: GetOwnerSymptomTop10ByRegionApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/top10-by-region/excel-download`, {
      params: data,
      responseType: 'arraybuffer',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 증상 Top 10 조회 - 전체 학교급 + 특정 카테고리
export async function getOwnerSymptomTop10ByCategoryApi(
  data: GetOwnerSymptomTop10ByCategoryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/top10-by-category`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 증상별 이용현황 조회
export async function getOwnerSymptomSearchApi(
  data: GetOwnerSymptomSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 기간별 처치 누적 집계 엑셀 다운로드
export async function getOwnerSymptomExcelDownloadApi(
  data: GetOwnerSymptomExcelDownloadApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel-download`, {
      params: data,
      responseType: 'arraybuffer',
    });
  } catch (err: any) {
    return err?.response;
  }
}
