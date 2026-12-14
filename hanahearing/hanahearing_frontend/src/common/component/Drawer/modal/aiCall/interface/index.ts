import type {
  CustomerMiddleConsultationType,
  CustomerMiddleReserveType,
} from '../../../../../../page/customer/detail/middle/interface';
import type { GetSmsCustomerListFranchiseIdFormItem } from '../../../../../../page/sms/interface';

/** AI 통화 pending 페이지 타입(예약 vs 상담). */
export type PageType = 'reservation' | 'consultation';

export type AICallPageItem = {
  key: string;
  requestId: number;
  type: PageType;
};

export type AICallPageDraftState = {
  reserveDraft: CustomerMiddleReserveType;
  consultationDraft: CustomerMiddleConsultationType;
  /** CAP·내부공유메모 LLM용 전체 전사(모달 텍스트영역에는 안 넣음) */
  callAiFullTranscript?: string;
  selectedCustomer: GetSmsCustomerListFranchiseIdFormItem | null;
  resolvedCustomerId: number | null;
  customerOptions: GetSmsCustomerListFranchiseIdFormItem[];
  resolutionType?: 'EXISTING' | 'NEW';
};

export type ApiEnvelope<T> = {
  data?: {
    code?: string;
    message?: string;
    result?: T;
  };
};

/** axios 응답/래핑 객체에서 메시지 추출용. */
export type ApiErrorShape = {
  response?: {
    data?: {
      message?: string;
    };
  };
  data?: {
    message?: string;
  };
  message?: string;
};

export type HearingAidProductShape = {
  productName?: string;
  productDetailData?: {
    productName?: string;
  };
};
