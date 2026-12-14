import type { CallAiPendingDetail } from '../../../../../../api/customer/callAi';
import type { ApiEnvelope } from '../interface';

/** API envelope에서 code 0000 검증 후 result 반환. */
export const getApiResult = <T>(res: ApiEnvelope<T>): T => {
  if (res?.data?.code !== '0000') {
    throw new Error(res?.data?.message ?? '조회에 실패했습니다.');
  }
  return res.data?.result as T;
};

/** pending 상세에서 표시용 전화번호 후보. */
export const resolvePhone = (detail?: CallAiPendingDetail) =>
  detail?.matchedPhoneNumber || detail?.caller || '';
