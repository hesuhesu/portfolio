import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { PostTreatmentLogApiForm } from '../interface/treatment-log';

const url = '/api/treatment-log';

// 처치 기록 삭제
export async function deleteTreatmentLogTreatmentLogOidApi({
  treatmentLogOid,
  schoolOid,
}: {
  treatmentLogOid: number | null;
  schoolOid: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.delete(
      `${url}/${treatmentLogOid}?schoolOid=${schoolOid}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 처치 기록 저장
export async function postTreatmentLogApi(
  data: PostTreatmentLogApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 직접입력 처치 내용 수정
export async function patchTreatmentLogOidContentApi({
  treatmentLogOid,
  treatment,
}: {
  treatmentLogOid: number | null;
  treatment: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${treatmentLogOid}/content`, {
      treatment: treatment,
    });
  } catch (err: any) {
    return err?.response;
  }
}
