import { consultationStreamingRecordingEngine } from './consultationStreamingRecordingEngine';

/** URL 고객과 녹음 엔진·폼 customerId 불일치 시 저장/CARP 차단용 메시지 */
export function getConsultationCustomerMismatchMessage(
  urlCustomerId: string | undefined,
  formCustomerId: number | null | undefined,
): string | null {
  if (!urlCustomerId) {
    return null;
  }

  const engineCustomerId = consultationStreamingRecordingEngine.getCustomerId();
  if (engineCustomerId && engineCustomerId !== urlCustomerId) {
    return '현재 고객과 녹음·전사 세션이 일치하지 않아 진행할 수 없습니다. 상담 화면을 다시 열어주세요.';
  }

  if (
    formCustomerId != null &&
    formCustomerId > 0 &&
    String(formCustomerId) !== urlCustomerId
  ) {
    return '화면 고객과 상담 데이터의 고객이 일치하지 않아 진행할 수 없습니다.';
  }

  return null;
}

/** 임시저장 시 URL 고객·폼·draft 소유 고객이 모두 일치할 때만 허용 */
export function canPersistConsultationDraft(
  urlCustomerId: string | undefined,
  options?: {
    formCustomerId?: number | null;
    draftOwnerCustomerId?: string | null;
  },
): boolean {
  if (!urlCustomerId) {
    return false;
  }
  if (
    getConsultationCustomerMismatchMessage(
      urlCustomerId,
      options?.formCustomerId,
    )
  ) {
    return false;
  }
  if (
    options?.draftOwnerCustomerId &&
    options.draftOwnerCustomerId !== urlCustomerId
  ) {
    return false;
  }
  return true;
}
