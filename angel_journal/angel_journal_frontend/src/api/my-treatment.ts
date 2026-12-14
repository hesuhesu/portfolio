import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetMyTreatmentApiForm,
  GetMyTreatmentExcelApiForm,
  PostMyTreatmentApiForm,
  PostMyTreatmentPageApiForm,
} from '../interface/my-treatment';

const url = '/api/my-treatment';

// 나의 처방(맞춤 처방) 목록 삭제
export async function deleteMyTreatmentApi({
  schoolOid,
  treatmentNumber,
}: {
  schoolOid: number | null;
  treatmentNumber: string[];
}): Promise<DefaultResType> {
  try {
    const params = new URLSearchParams();
    if (schoolOid !== null) params.append('schoolOid', String(schoolOid));
    treatmentNumber.forEach((num) => params.append('treatmentNumber', num));

    return await baseApi.delete(`${url}?${params.toString()}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 나의 처방(맞춤 처방) 내 증상/처치 삭제
export async function deleteMytreatmentOidApi({
  treatmentNumber,
  oid,
}: {
  treatmentNumber: number | null;
  oid: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.delete(
      `${url}/${oid}?treatmentNumber=${treatmentNumber}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 나의 처방(맞춤 처방) 목록 조회
export async function getMytreatmentApi(
  data: GetMyTreatmentApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}?schoolOid=${data.schoolOid}&symptom=${data.symptom}&symptomCategoryCodeList=${data.symptomCategoryCodeList}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 나의 처방(맞춤 처방) 목록 엑셀 다운
export async function getMytreatmentExcelApi(
  data: GetMyTreatmentExcelApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 나의 처방(맞춤 처방) 저장 - 메인페이지
export async function postMytreatmentApi(
  data: PostMyTreatmentApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// // 나의 처방(맞춤 처방) 내 처방 추가
// export async function postMytreatmentTreatmentApi(
//   data: PostMyTreatmentTreatmentApiForm,
// ): Promise<DefaultResType> {
//   try {
//     return await baseApi.post(`${url}/treatment`, data);
//   } catch (err: any) {
//     return err?.response;
//   }
// }

// // 나의 처방(맞춤 처방) 내 증상 추가
// export async function postMytreatmentSymptomApi(
//   data: PostMyTreatmentSymptomApiForm,
// ): Promise<DefaultResType> {
//   try {
//     return await baseApi.post(`${url}/symptom`, data);
//   } catch (err: any) {
//     return err?.response;
//   }
// }

// 나의 처방(맞춤 처방) 저장 - 맞춤 처방 페이지
export async function postMytreatmentPageApi(
  data: PostMyTreatmentPageApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/page`, data);
  } catch (err: any) {
    return err?.response;
  }
}
