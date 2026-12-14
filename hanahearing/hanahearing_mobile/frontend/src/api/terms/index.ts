import { baseApi } from '@/common/utils/axiosConfig';
import type { CommonResponse } from '@/common/types/response';

/** 공용 terms 테이블 약관 1건 (anos 와 동일 내용) */
export interface TermsItem {
  termsId: number;
  title: string;
  content: string;
  version: string | null;
  isMandatory: boolean;
}

const url = 'api/terms';

/** 약관 목록 조회 — 동의 화면 본문 표시용 */
export async function getTermsApi(): Promise<
  CommonResponse<TermsItem[]> | undefined
> {
  try {
    const res = await baseApi.get<CommonResponse<TermsItem[]>>(url);
    return res.data;
  } catch (err: unknown) {
    return (err as { response?: { data?: CommonResponse<TermsItem[]> } })
      ?.response?.data;
  }
}
