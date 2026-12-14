import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  PostSymptomApiForm,
  PostSymptomLogApiForm,
} from '../interface/symptom-log';

const url = '/api/symptom-log';

// 증상 기록 삭제
export async function deleteSymptomLogSymptomLogOidApi({
  symptomLogOid,
  schoolOid,
}: {
  symptomLogOid: number | null;
  schoolOid: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.delete(
      `${url}/${symptomLogOid}?schoolOid=${schoolOid}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 증상 기록 저장
export async function postSymptomLogApi(
  data: PostSymptomLogApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

const url2 = '/api/symptom';

// 특정 학교, 증상계통에 속한 증상 목록 조회
export async function getSymptomApi({
  schoolOid,
  symptomCategoryCode,
}: {
  schoolOid: number | null;
  symptomCategoryCode: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(url2, {
      params: {
        schoolOid: schoolOid,
        symptomCategoryCode: symptomCategoryCode,
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 병명목록 전체 조회
export async function getSymptomAllApi(
  schoolOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/all`, {
      params: {
        schoolOid: schoolOid,
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 병명 정보 생성/수정
export async function postSymptomApi(
  data: PostSymptomApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url2, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 직접입력 증상 내용 수정
export async function patchSymptomLogOidContentApi({
  symptomLogOid,
  symptom,
}: {
  symptomLogOid: number | null;
  symptom: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${symptomLogOid}/content`, {
      symptom: symptom,
    });
  } catch (err: any) {
    return err?.response;
  }
}
