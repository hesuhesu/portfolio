import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/customer';

/** 백엔드 checklist item_label 과 동일해야 스텝8 설문 분기 가능 */
export const K_APHAB_BENEFIT_PROFILE_ITEM_LABEL =
  'K-APHAB 청각편익 프로파일 (24문항 부록)';

/** PDF·미리보기 layout — 백엔드 CustomerKAphabBenefitProfileService 상수와 동일 */
export const BENEFIT_PROFILE_PDF_LAYOUT_STEP8_BUNDLE = 'STEP8_BUNDLE';
export const BENEFIT_PROFILE_PDF_LAYOUT_KAPHAB_ONLY = 'KAPHAB_ONLY';

/** React Query 키 — 입력 모달·PDF 미리보기·mutation 무효화가 동일해야 캐시가 맞는다 */
export const benefitProfileQueryKey = (customerId: number) =>
  ['kAphabBenefitProfile', customerId] as const;

/** 입력 직후 미리보기 등 짧은 간격 중복 GET 완화 */
export const BENEFIT_PROFILE_SURVEY_STALE_MS = 60_000;

export type CustomerKAphabBenefitProfileResult = {
  customerId: number;
  recordDate: string;
  q1Wo: string | null;
  q1W: string | null;
  q2Wo: string | null;
  q2W: string | null;
  q3Wo: string | null;
  q3W: string | null;
  q4Wo: string | null;
  q4W: string | null;
  q5Wo: string | null;
  q5W: string | null;
  q6Wo: string | null;
  q6W: string | null;
  q7Wo: string | null;
  q7W: string | null;
  q8Wo: string | null;
  q8W: string | null;
  q9Wo: string | null;
  q9W: string | null;
  q10Wo: string | null;
  q10W: string | null;
  q11Wo: string | null;
  q11W: string | null;
  q12Wo: string | null;
  q12W: string | null;
  q13Wo: string | null;
  q13W: string | null;
  q14Wo: string | null;
  q14W: string | null;
  q15Wo: string | null;
  q15W: string | null;
  q16Wo: string | null;
  q16W: string | null;
  q17Wo: string | null;
  q17W: string | null;
  q18Wo: string | null;
  q18W: string | null;
  q19Wo: string | null;
  q19W: string | null;
  q20Wo: string | null;
  q20W: string | null;
  q21Wo: string | null;
  q21W: string | null;
  q22Wo: string | null;
  q22W: string | null;
  q23Wo: string | null;
  q23W: string | null;
  q24Wo: string | null;
  q24W: string | null;
  earlyConsult?: Record<string, unknown> | null;
  earlyConsultComplete?: boolean | null;
  pdfFileKey: string | null;
  pdfGeneratedAt: string | null;
};

type BenefitSurveyKey = Exclude<
  keyof CustomerKAphabBenefitProfileResult,
  | 'customerId'
  | 'recordDate'
  | 'pdfFileKey'
  | 'pdfGeneratedAt'
  | 'earlyConsult'
  | 'earlyConsultComplete'
>;

export type CustomerKAphabBenefitProfilePayload = Partial<
  Pick<CustomerKAphabBenefitProfileResult, BenefitSurveyKey>
> & { earlyConsult?: Record<string, string> };

/** K-APHAB 24문항 부록 조회 */
export async function getCustomerKAphabBenefitProfileApi(
  customerId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${customerId}/k-aphab/benefit-profile`);
  } catch (err: any) {
    return err?.response;
  }
}

/** GET 응답 code·result 검증 후 엔티티 반환 (useQuery queryFn·미리보기 prepare 공통) */
export async function fetchBenefitProfileSurveyResult(
  customerId: number,
): Promise<CustomerKAphabBenefitProfileResult> {
  const res = await getCustomerKAphabBenefitProfileApi(customerId);
  const formData = res?.data as
    | {
        code?: string;
        message?: string;
        result?: CustomerKAphabBenefitProfileResult | null;
      }
    | undefined;
  if (!formData || formData.code !== '0000') {
    throw new Error(formData?.message ?? '설문 데이터를 불러오지 못했습니다.');
  }
  if (!formData.result) {
    throw new Error('설문 기본 데이터를 불러오지 못했습니다.');
  }
  return formData.result;
}

/** K-APHAB 24문항 부록 저장 (합본 PDF·reconcile) */
export async function putCustomerKAphabBenefitProfileApi(
  customerId: number,
  payload: CustomerKAphabBenefitProfilePayload,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(
      `${url}/${customerId}/k-aphab/benefit-profile`,
      payload,
    );
  } catch (err: any) {
    return err?.response;
  }
}

/** 합본 PDF Blob */
export async function getCustomerKAphabBenefitProfilePdfApi(
  customerId: number,
  layout?: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/${customerId}/k-aphab/benefit-profile/pdf`,
      {
        params: layout ? { layout } : undefined,
        responseType: 'blob',
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

/** 합본 PDF 미리보기(페이지별 PNG base64 배열) */
export async function getCustomerKAphabBenefitProfilePreviewPrintApi(
  customerId: number,
  layout?: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/${customerId}/k-aphab/benefit-profile/preview-print`,
      { params: layout ? { layout } : undefined },
    );
  } catch (err: any) {
    return err?.response;
  }
}
