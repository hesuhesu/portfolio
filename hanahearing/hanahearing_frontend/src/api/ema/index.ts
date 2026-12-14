import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const questionUrl = 'api/ema/admin/questions';
const itemUrl = 'api/ema/admin';
const pointSettingUrl = 'api/ema/admin/point-settings';

// ── 질문 CRUD ──

export async function getEmaQuestionListApi(
  data: Record<string, any>,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(questionUrl, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getEmaQuestionDetailApi(
  id: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${questionUrl}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function createEmaQuestionApi(
  data: Record<string, any>,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(questionUrl, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function updateEmaQuestionApi(
  id: number,
  data: Record<string, any>,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${questionUrl}/${id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function patchEmaQuestionActiveApi(
  id: number,
  data: { isActive: boolean },
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${questionUrl}/${id}/active`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// ── 문항 CRUD ──

export async function getEmaQuestionItemListApi(
  questionId: number,
  params: { pageNo: number; limit: number },
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${questionUrl}/${questionId}/items`, { params });
  } catch (err: any) {
    return err?.response;
  }
}

export async function createEmaQuestionItemApi(
  questionId: number,
  data: { text: string; value: number },
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${questionUrl}/${questionId}/items`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function updateEmaQuestionItemApi(
  id: number,
  data: { text: string; value: number },
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${itemUrl}/items/${id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function patchEmaQuestionItemActiveApi(
  id: number,
  data: { isActive: boolean },
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${itemUrl}/items/${id}/active`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// ── 분기 규칙 CRUD ──

const branchRuleUrl = 'api/ema/admin';

export async function getEmaBranchRuleListApi(
  questionId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${branchRuleUrl}/questions/${questionId}/branch-rules`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function createEmaBranchRuleApi(
  questionId: number,
  data: Record<string, any>,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${branchRuleUrl}/questions/${questionId}/branch-rules`,
      data,
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function updateEmaBranchRuleApi(
  branchId: number,
  data: Record<string, any>,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${branchRuleUrl}/branch-rules/${branchId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function deleteEmaBranchRuleApi(
  branchId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${branchRuleUrl}/branch-rules/${branchId}`);
  } catch (err: any) {
    return err?.response;
  }
}

// ── 월간 리포트 설정 (통계 설정) ──

const statConfigUrl = 'api/ema/admin/stat-configs';

export async function getEmaStatConfigsApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(statConfigUrl);
  } catch (err: any) {
    return err?.response;
  }
}

export async function updateEmaStatConfigApi(
  statConfigId: number,
  data: Record<string, any>,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${statConfigUrl}/${statConfigId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// ── 적립금 관리 CRUD ──

export async function getEmaPointSettingsApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(pointSettingUrl);
  } catch (err: any) {
    return err?.response;
  }
}

export async function updateEmaPointSettingsApi(
  data: Record<string, any>,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(pointSettingUrl, { items: data });
  } catch (err: any) {
    return err?.response;
  }
}
