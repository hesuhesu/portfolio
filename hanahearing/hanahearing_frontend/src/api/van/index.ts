import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

/** VAN 결제 실패 로그 적재 요청 */
export type PostVanPaymentFailLogApiForm = {
  correlationId?: string;
  phase: 'VAN_REQUEST' | 'VAN_RESPONSE' | 'BE_PERSIST' | 'ABORT';
  domainType: 'SALE' | 'EXPERIENCE' | 'REPAIR';
  saleId?: number;
  experienceId?: number;
  repairId?: number;
  franchiseId?: number;
  customerId?: number;
  userId?: number;
  paymentType?: number;
  operation?: string;
  paidAmount?: number;
  paidAmountTax?: number;
  paidAmountNoTax?: number;
  installmentMonth?: string;
  vanStatusCode?: string;
  vanRejectCode?: string;
  approvalNumber?: string;
  uniqueTransactionId?: string;
  exceptionCode?: string;
  errorMessage?: string;
  requestPayload?: string;
  responsePayload?: string;
  vanRequestedAt?: string;
  vanRespondedAt?: string;
  durationMs?: number;
  clientSource?: 'DESKTOP' | 'MOBILE';
  logSource?: 'FE' | 'BE';
};

/** VAN/결제 실패 로그 DB 적재 (JWT 필요). */
export async function postVanPaymentFailLogApi(
  data: PostVanPaymentFailLogApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post('/api/van/payment-fail-log', data);
  } catch (err: any) {
    return err?.response;
  }
}
