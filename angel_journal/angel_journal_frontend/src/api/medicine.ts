import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetMedicineListApiForm,
  GetMedicineOidHistoryApiForm,
  GetMedicineRequestApiForm,
  GetMedicineStockApiForm,
  GetMedicineStockCorrenctionListApiForm,
  GetMedicineStockExcelApiForm,
  PatchMedicineOidApiForm,
  PatchMedicineRequestApiForm,
  PostMedicineApiForm,
  PostMedicineRequestApiForm,
  PostMedicineStockApiForm,
} from '../interface/medicine';

const url = '/api/medicine';

// 등록된 의약품 삭제
export async function deleteMedicineApi(
  medicineOids: number[],
): Promise<DefaultResType> {
  try {
    const queryString = medicineOids.map((id) => `medicineOid=${id}`).join('&');
    return await baseApi.delete(`${url}?${queryString}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 등록된 학교 약품 목록 조회
export async function getMedicineApi(
  schoolOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}?schoolOid=${schoolOid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 의약품 등록 요청 목록 조회
export async function getMedicineRequestApi(
  data: GetMedicineRequestApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/request`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 약품 단일 상세 정보
export async function getMedicineOidApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 의약품 사용 내역
export async function getMedicineOidHistoryApi(
  data: GetMedicineOidHistoryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/${data.oid}/history?startDate=${data.startDate}&endDate=${data.endDate}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 의약품 재고 현황
export async function getMedicineStockApi(
  data: GetMedicineStockApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/stock`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 재고 현황 엑셀 다운로드
export async function getMedicineStockExcelApi(
  data: GetMedicineStockExcelApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/stock/excel`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 전체 의약품 목록(천사방)
export async function getMedicineListApi(
  data: GetMedicineListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/list`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 천사방 약품 상세 조회
export async function getMedicineBangOidApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/bang/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 의약품 등록 요청 정보 업데이트
export async function patchMedicineRequestApi(
  data: PatchMedicineRequestApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/request`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 의약품 수정
export async function patchMedicineOidApi(
  data: PatchMedicineOidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${data.oid}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 의약품 사용 등록
export async function postMedicineApi(
  data: PostMedicineApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 의약품 등록 요청 생성
export async function postMedicineRequestApi(
  data: PostMedicineRequestApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/request`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 의약품 구매/재고보정 목록
export async function getMedicineStockCorrectionListApi(
  data: GetMedicineStockCorrenctionListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/stock/correction-list`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 의약품 재고 정보 수정
export async function postMedicineStockApi(
  data: PostMedicineStockApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/stock`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 구매/재고보정 목록 삭제
export async function deleteMedicineStockApi(
  oid: number[],
): Promise<DefaultResType> {
  try {
    const queryString = oid.map((id) => `oid=${id}`).join('&');
    return await baseApi.delete(`${url}/stock?${queryString}`);
  } catch (err: any) {
    return err?.response;
  }
}
