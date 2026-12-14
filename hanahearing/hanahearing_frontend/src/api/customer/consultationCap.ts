import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/consultation/cap';

export type CapClassifyResult = {
  complain: string;
  action: string;
  record: string;
  plan: string;
  speakerText?: string;
  listenerText?: string;
};

/** 전사 원문을 Complain / Action / Record / Plan HTML로 분류 */
export async function postConsultationCapClassifyApi(data: {
  transcript: string;
  llmProvider?: 'gemini' | 'openai' | 'claude';
  /** DB STT 키 모드(USE_FRANCHISE_STT_KEY_FROM_DB)에서 franchise_stt_key 조회용 — 필수 */
  franchiseId?: number | null;
}): Promise<DefaultResType<CapClassifyResult>> {
  return await baseApi.post(`${url}/classify`, data);
}
