import type { CallAiPendingDetail } from '../../../../../../api/customer/callAi';
import {
  defaultCustomerMiddleConsultation,
  defaultCustomerMiddleReserve,
  type CustomerMiddleConsultationType,
  type CustomerMiddleReserveType,
} from '../../../../../../page/customer/detail/middle/interface';
import type { GetSmsCustomerListFranchiseIdFormItem } from '../../../../../../page/sms/interface';
import type { AICallPageDraftState } from '../interface';
import dayjs from 'dayjs';
import { formatCallTranscriptForDisplay } from './aiCallDisplayTranscript';
import { resolvePhone } from './apiResult';

/** datetime-local 입력용 (초·타임존 접미사 제거) */
const toDatetimeLocalValue = (isoLike: string | undefined | null): string => {
  if (isoLike == null || !String(isoLike).trim()) {
    return '';
  }
  const d = dayjs(isoLike);
  if (!d.isValid()) {
    return '';
  }
  return d.format('YYYY-MM-DDTHH:mm');
};

/** 서버 pending 상세로 페이지 초안 상태를 구성한다. */
export const buildDraftState = (
  detail: CallAiPendingDetail,
  franchiseId: number,
  franchiseName: string,
  managerId: number,
  managerName: string,
): AICallPageDraftState => {
  const reserveDraft: CustomerMiddleReserveType = {
    ...defaultCustomerMiddleReserve,
    ...(detail.reservationDraft ?? {}),
    franchiseId,
    franchiseName,
    managerId,
    managerName,
    customerId: Number(detail.customerId ?? 0),
    customerName: detail.customerName ?? '',
  };

  const fullTranscript = (detail.transcriptText ?? '').trim();
  const displayTranscript = formatCallTranscriptForDisplay(fullTranscript);

  const rawCd = detail.consultationDraft as
    | {
        consultationDate?: string;
        consultationSummary?: string | null;
        transcript?: string | null;
      }
    | undefined;
  // 상담 일시는 예약시간(reserveAt)으로 보정하지 않는다.
  let consultationDate = toDatetimeLocalValue(rawCd?.consultationDate);
  if (!consultationDate && detail.callStartedAt) {
    consultationDate = toDatetimeLocalValue(detail.callStartedAt);
  }
  if (!consultationDate && detail.updatedAt) {
    consultationDate = toDatetimeLocalValue(detail.updatedAt);
  }
  if (!consultationDate && detail.createdAt) {
    consultationDate = toDatetimeLocalValue(detail.createdAt);
  }

  const summaryTrim = String(rawCd?.consultationSummary ?? '').trim();
  const serverTranscriptTrim = String(rawCd?.transcript ?? '').trim();
  // AI 요약·서버 transcript 우선, 없으면 전사 파일(원문은 callAiFullTranscript)
  const transcriptForForm =
    summaryTrim || serverTranscriptTrim || displayTranscript;

  const consultationDraft: CustomerMiddleConsultationType = {
    ...defaultCustomerMiddleConsultation,
    ...(detail.consultationDraft ?? {}),
    franchiseId,
    franchiseName,
    managerId,
    managerName,
    customerId: Number(detail.customerId ?? 0),
    customerName: detail.customerName ?? '',
    consultationDate,
    transcript: transcriptForForm,
  };

  const selectedCustomer =
    detail.customerId && detail.customerName
      ? ({
          customerId: Number(detail.customerId),
          name: detail.customerName,
          birth: '',
          defaultNumber: resolvePhone(detail),
        } as GetSmsCustomerListFranchiseIdFormItem)
      : null;

  const customerOptions = (detail.candidateCustomers ?? []).reduce<
    GetSmsCustomerListFranchiseIdFormItem[]
  >((acc, candidate) => {
    const customerId = Number(candidate.customerInfo?.customerId ?? 0);
    if (!customerId) {
      return acc;
    }
    if (acc.some((item) => Number(item.customerId) === customerId)) {
      return acc;
    }
    acc.push({
      customerId,
      name: candidate.customerInfo?.name ?? '',
      birth: '',
      defaultNumber: candidate.number ?? '',
    } as GetSmsCustomerListFranchiseIdFormItem);
    return acc;
  }, []);
  if (
    selectedCustomer &&
    !customerOptions.some(
      (item) => Number(item.customerId) === Number(selectedCustomer.customerId),
    )
  ) {
    customerOptions.unshift(selectedCustomer);
  }

  return {
    reserveDraft,
    consultationDraft,
    callAiFullTranscript: fullTranscript,
    selectedCustomer,
    resolvedCustomerId: detail.customerId ? Number(detail.customerId) : null,
    customerOptions,
  };
};

export type ApplyCustomerOptions = {
  appendOption?: boolean;
};

/** 고객 선택 모달/AI 후보 선택 공통 상태 갱신(순수). */
export const applySelectedCustomerToState = (
  prev: AICallPageDraftState,
  customer: GetSmsCustomerListFranchiseIdFormItem,
  options?: ApplyCustomerOptions,
): AICallPageDraftState => {
  const appendOption = options?.appendOption ?? false;
  return {
    ...prev,
    selectedCustomer: customer,
    resolvedCustomerId: Number(customer?.customerId ?? 0) || null,
    customerOptions: appendOption
      ? prev.customerOptions.some(
          (item) => Number(item.customerId) === Number(customer?.customerId),
        )
        ? prev.customerOptions
        : [...prev.customerOptions, customer]
      : prev.customerOptions,
    resolutionType: 'EXISTING',
    reserveDraft: {
      ...prev.reserveDraft,
      customerId: Number(customer?.customerId ?? 0),
      customerName: customer?.name ?? '',
      customerBirth: customer?.birth ?? '',
    },
    consultationDraft: {
      ...prev.consultationDraft,
      customerId: Number(customer?.customerId ?? 0),
      customerName: customer?.name ?? '',
      customerBirth: customer?.birth ?? '',
    },
  };
};
