import type { AccountTokens } from '@/common/utils/deviceStore';
import { baseApi } from '@/common/utils/axiosConfig';
import type { CommonResponse } from '@/common/types/response';

export interface MobileLoginRequest {
  otp: string;
}

export interface MobileLoginResponse {
  code: string;
  accessToken: string;
  refreshToken: string;
  tutorialEmaCompleted?: boolean;
  tutorialGuideCompleted?: boolean;
  termsAgreed?: boolean;
}

export interface MobileAccountSummary {
  code: string;
  customerName: string;
  centerName: string;
  franchiseTel: string | null;
  tutorialEmaCompleted: boolean;
  tutorialGuideCompleted: boolean;
  termsAgreed: boolean;
}

export interface MobileAccountSummaryRequest {
  accountList: AccountTokens[];
}
const url = 'api/auth';

/** OTP 인증 후 JWT 발급·기기 등록 */
export async function postAuthLoginApi(
  data: MobileLoginRequest,
): Promise<CommonResponse<MobileLoginResponse> | undefined> {
  try {
    const res = await baseApi.post<CommonResponse<MobileLoginResponse>>(
      `${url}/login`,
      data,
    );
    return res.data;
  } catch (err: unknown) {
    return (
      err as { response?: { data?: CommonResponse<MobileLoginResponse> } }
    )?.response?.data;
  }
}

/** 리프레시 토큰으로 액세스 토큰 재발급 */
export async function postAuthReissueApi(
  refreshToken: string,
): Promise<CommonResponse<MobileLoginResponse> | undefined> {
  try {
    const res = await baseApi.post<CommonResponse<MobileLoginResponse>>(
      `${url}/reissue`,
      { refreshToken },
    );
    return res.data;
  } catch (err: unknown) {
    return (
      err as { response?: { data?: CommonResponse<MobileLoginResponse> } }
    )?.response?.data;
  }
}

/** 기기 JWT 앱코드 목록으로 센터·고객 정보 조회 */
export async function postAuthAccountsApi(
  data: MobileAccountSummaryRequest,
): Promise<CommonResponse<MobileAccountSummary[]> | undefined> {
  try {
    const res = await baseApi.post<CommonResponse<MobileAccountSummary[]>>(
      'api/account/summaries',
      data,
    );
    return res.data;
  } catch (err: unknown) {
    return (
      err as { response?: { data?: CommonResponse<MobileAccountSummary[]> } }
    )?.response?.data;
  }
}

/** 약관 동의 — terms_agreed_at 기록 + 동의한 terms_id 이력 저장 */
export async function postAccountTermsAgreeApi(
  termsIds?: number[],
): Promise<CommonResponse<null> | undefined> {
  try {
    const res = await baseApi.post<CommonResponse<null>>(
      'api/account/terms-agree',
      { termsIds: termsIds ?? [] },
    );
    return res.data;
  } catch (err: unknown) {
    return (err as { response?: { data?: CommonResponse<null> } })?.response
      ?.data;
  }
}

/** 청취 연습 완료 — mo_app_code.tutorial_ema_completed_at 기록 */
export async function postAccountTutorialEmaApi(): Promise<
  CommonResponse<null> | undefined
> {
  try {
    const res = await baseApi.post<CommonResponse<null>>(
      'api/account/onboarding/tutorial-ema',
    );
    return res.data;
  } catch (err: unknown) {
    return (err as { response?: { data?: CommonResponse<null> } })?.response
      ?.data;
  }
}

/** 착용 가이드 완료 — mo_app_code.tutorial_guide_completed_at 기록 */
export async function postAccountTutorialGuideApi(): Promise<
  CommonResponse<null> | undefined
> {
  try {
    const res = await baseApi.post<CommonResponse<null>>(
      'api/account/onboarding/tutorial-guide',
    );
    return res.data;
  } catch (err: unknown) {
    return (err as { response?: { data?: CommonResponse<null> } })?.response
      ?.data;
  }
}
