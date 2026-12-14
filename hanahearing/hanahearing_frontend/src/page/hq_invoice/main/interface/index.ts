import dayjs from 'dayjs';

export interface GetHqInvoiceApiForm {
  /** 청구서 관리 검색 [요청] */
  franchiseId: string;
  keyword: string;
  type: string; // 구분 0.전체, 1.주문, 2.수리, 3기타
  fromDate: string; // 시작일
  toDate: string; // 종료일
  isActive: boolean; // 납부 여부
  limit: string;
  pageNo: string;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
  etc: string;
}
export const defaultGetHqInvoiceApiForm: GetHqInvoiceApiForm = {
  franchiseId: '',
  keyword: '',
  type: '0',
  fromDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'), // 6개월 전
  toDate: dayjs().format('YYYY-MM-DD'),
  isActive: false,
  limit: '10',
  pageNo: '1',
  sortBy: null,
  sortDir: null,
  etc: '-1',
};

export interface GetHqInvoiceFormItem {
  hqInvoiceId: number;
  centerName: string;
  typeName: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // 예: "2025-08-21"
  issuedFlag: boolean;
  paidFlag: boolean;
  payAvailableFlag: boolean;
  remark: string;
}
export interface GetHqInvoiceForm {
  /** 청구서 관리 검색 [응답] */
  list: GetHqInvoiceFormItem[];
  totalCount: number;
}

export interface GetHqInvoiceHqInvoiceIdForm {
  /** 청구서 상세 [응답] */
  hqInvoiceId: number;
  franchiseId: number;
  type: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // 예: "2025-08-21"
  issuedFlag: boolean;
  paidFlag: boolean;
  issuedAt: string; // 예: ISO DateTime "2025-08-21T00:31:03.931Z"
  paidAt: string; // 예: ISO DateTime
  remark: string;
  ordersId: number;
  repairId: number;
  createdAt: string; // 예: ISO DateTime
  updatedAt: string; // 예: ISO DateTime
  mgtKey: string;
  taxType: number;
}

export interface PostHqInvoiceApiForm {
  /** 청구서 신규 등록 및 발행 [요청] */
  hqInvoiceId: number | null;
  franchiseId: number | null;
  type: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // 예: "2025-08-21"
  remark: string;
  ordersId: number | null;
  repairId: number | null;
  mgtKey: string;
  taxType: string;
}
export const defaultPostHqInvoiceApiForm: PostHqInvoiceApiForm = {
  hqInvoiceId: null,
  franchiseId: null,
  type: '1',
  brand: '',
  content: '',
  quantity: 0,
  amount: 0,
  invoiceDate: dayjs().format('YYYY-MM-DD'),
  remark: '',
  ordersId: null,
  repairId: null,
  mgtKey: '',
  taxType: '2',
};
export interface PostHqInvoiceForm {
  /** 청구서 신규 등록 및 발행 [응답] */
  hqInvoiceId: number;
  franchiseId: number;
  type: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // "YYYY-MM-DD"
  issuedFlag: boolean;
  paidFlag: boolean;
  issuedAt: string; // ISO DateTime string
  paidAt: string; // ISO DateTime string
  remark: string;
  ordersId: number;
  repairId: number;
  createdAt: string; // ISO DateTime string
  updatedAt: string; // ISO DateTime string
  mgtKey: string;
  taxType: number;
}

export interface PostHqInvoiceHqInvoiceIdApiForm {
  /** 청구서 수정 [요청] */
  hqInvoiceId: number;
  franchiseId: number;
  type: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // 예: "2025-08-21"
  issuedFlag: boolean;
  paidFlag: boolean;
  issuedAt: string; // ISO DateTime 예: "2025-08-21T00:34:25.052Z"
  paidAt: string; // ISO DateTime
  remark: string;
  ordersId: number;
  repairId: number;
  createdAt: string; // ISO DateTime
  updatedAt: string; // ISO DateTime
  mgtKey: string;
  taxType: number;
}
export const defaultPostHqInvoiceHqInvoiceIdApiForm: PostHqInvoiceHqInvoiceIdApiForm =
  {
    hqInvoiceId: 0,
    franchiseId: 0,
    type: '',
    brand: '',
    content: '',
    quantity: 0,
    amount: 0,
    invoiceDate: '', // 필요 시 new Date().toISOString().slice(0, 10) 로 기본값 설정 가능
    issuedFlag: false,
    paidFlag: false,
    issuedAt: '',
    paidAt: '',
    remark: '',
    ordersId: 0,
    repairId: 0,
    createdAt: '',
    updatedAt: '',
    mgtKey: '',
    taxType: 0,
  };
export interface PostHqInvoiceHqInvoiceIdForm {
  /** 청구서 수정 [응답] */
  hqInvoiceId: number;
  franchiseId: number;
  type: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // 예: "2025-08-21"
  issuedFlag: boolean;
  paidFlag: boolean;
  issuedAt: string; // ISO DateTime 예: "2025-08-21T00:34:25.052Z"
  paidAt: string; // ISO DateTime
  remark: string;
  ordersId: number;
  repairId: number;
  createdAt: string; // ISO DateTime
  updatedAt: string; // ISO DateTime
  mgtKey: string;
  taxType: number;
}

export interface PostHqInvoiceTaxReIssueHqInvoiceIdApiForm {
  /** 세금 계산서 재발행 [요청] */
  hqInvoiceId: number;
  franchiseId: number;
  type: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // 예: "2025-08-21"
  issuedFlag: boolean;
  paidFlag: boolean;
  issuedAt: string; // ISO DateTime, 예: "2025-08-21T00:37:22.624Z"
  paidAt: string; // ISO DateTime
  remark: string;
  ordersId: number;
  repairId: number;
  createdAt: string; // ISO DateTime
  updatedAt: string; // ISO DateTime
  mgtKey: string;
  taxType: number;
}
export const defaultPostHqInvoiceTaxReIssueHqInvoiceIdApiForm: PostHqInvoiceTaxReIssueHqInvoiceIdApiForm =
  {
    hqInvoiceId: 0,
    franchiseId: 0,
    type: '',
    brand: '',
    content: '',
    quantity: 0,
    amount: 0,
    invoiceDate: '', // 필요 시 new Date().toISOString().slice(0, 10) 사용 가능
    issuedFlag: false,
    paidFlag: false,
    issuedAt: '',
    paidAt: '',
    remark: '',
    ordersId: 0,
    repairId: 0,
    createdAt: '',
    updatedAt: '',
    mgtKey: '',
    taxType: 0,
  };

export interface PostHqInvoiceTaxReIssueHqInvoiceIdForm {
  /** 세금 계산서 재발행 [응답] */
  hqInvoiceId: number;
  franchiseId: number;
  type: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // 예: "2025-08-21"
  issuedFlag: boolean;
  paidFlag: boolean;
  issuedAt: string; // ISO DateTime, 예: "2025-08-21T00:37:22.624Z"
  paidAt: string; // ISO DateTime
  remark: string;
  ordersId: number;
  repairId: number;
  createdAt: string; // ISO DateTime
  updatedAt: string; // ISO DateTime
  mgtKey: string;
  taxType: number;
}
