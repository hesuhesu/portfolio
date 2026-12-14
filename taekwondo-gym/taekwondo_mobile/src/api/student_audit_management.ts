import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  PostV1StudentAuditInsertApiForm,
  PostV1StudentAuditSelectTargetApiForm,
  PostV1StudentAuditUpdateApiForm,
  PostV1StudentResultBdgCreateApiForm,
  PostV1StudentResultSelectSaveApiForm,
} from '../interface/student_audit_management';

const url = 'api/v1/student';

export async function postV1StudentAuditInsertApi( // 수련생 심사 등록
  data: PostV1StudentAuditInsertApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/audit/insert`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentAuditSelectResultApi( // 수련생 심사 결과 조회
  g_master_id: string,
  gym_id: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/audit/select-result`, {
      g_master_id: g_master_id,
      gym_id: gym_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentAuditSelectTargetApi( // 수련생 심사 대상 조회
  data: PostV1StudentAuditSelectTargetApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/audit/select-target`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentAuditUpdateApi( // 수련생 심사 수정
  data: PostV1StudentAuditUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/audit/update`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentResultBdgCreateApi( // 수련생 배지 발급
  data: PostV1StudentResultBdgCreateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/result/bdg_create`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentResultSelectSaveApi( // 수련생 심사 결과 리스트
  data: PostV1StudentResultSelectSaveApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/result/select-save`, data);
  } catch (err: any) {
    return err?.response;
  }
}
