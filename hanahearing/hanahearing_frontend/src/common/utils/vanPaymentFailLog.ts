import {
  postVanPaymentFailLogApi,
  PostVanPaymentFailLogApiForm,
} from '../../api/van';

export type VanFailLogPhase = PostVanPaymentFailLogApiForm['phase'];
export type VanFailLogDomainType = PostVanPaymentFailLogApiForm['domainType'];
export type VanFailLogClientSource = NonNullable<
  PostVanPaymentFailLogApiForm['clientSource']
>;

/** VAN 호출에 실어 보내는 실패 로그 컨텍스트 */
export type VanFailLogContext = {
  correlationId: string;
  domainType: VanFailLogDomainType;
  phase?: VanFailLogPhase;
  saleId?: number;
  experienceId?: number;
  repairId?: number;
  franchiseId?: number;
  customerId?: number;
  paymentType?: number;
  paidAmount?: number;
  paidAmountTax?: number;
  paidAmountNoTax?: number;
  installmentMonth?: string;
  clientSource: VanFailLogClientSource;
  vanRequestedAt?: string;
  requestPayload?: string;
};

/** 결제 시도 correlation + 요청 시각 생성 */
export function createVanPaymentAttempt(): {
  correlationId: string;
  vanRequestedAt: string;
  startedAtMs: number;
} {
  return {
    correlationId:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `van-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    vanRequestedAt: new Date().toISOString(),
    startedAtMs: Date.now(),
  };
}

/** 실패 로그만 fire-and-forget (UX·스피너 영향 없음). */
export function logVanPaymentFail(payload: PostVanPaymentFailLogApiForm): void {
  void postVanPaymentFailLogApi({
    operation: 'PAY',
    logSource: 'FE',
    ...payload,
  }).catch(() => {
    // 로그 실패는 결제 UX를 막지 않음
  });
}

export function durationMsFrom(
  startedAtMs?: number,
  endedAtMs: number = Date.now(),
): number | undefined {
  if (startedAtMs == null) return undefined;
  return Math.max(0, endedAtMs - startedAtMs);
}
