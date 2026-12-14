import dayjs from 'dayjs';

export interface GetPostpaidFranchiseIdApiForm {
  /** 후입금 검색 [요청] */
  franchiseId: number | null;
  type: string; // 0. 전체, 1. 주문, 2. 수리, 3. 기타
  fromDate: string;
  toDate: string;
  isActive: string;
  pageNo: number;
  size: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetPostpaidFranchiseIdApiForm: GetPostpaidFranchiseIdApiForm =
  {
    franchiseId: null,
    type: '0',
    fromDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    toDate: dayjs().format('YYYY-MM-DD'),
    isActive: '',
    pageNo: 1,
    size: 10,
    sortBy: null,
    sortDir: null,
  };
export interface GetPostpaidFranchiseIdForm {
  /** 후입금 검색 [응답] */
  list: GetPostpaidFranchiseIdFormItem[];
  totalCount: number;
  totalAmount: number;
}
export interface GetPostpaidFranchiseIdFormItem {
  hqInvoiceId: number;
  centerName: string;
  typeName: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // 날짜 문자열 (ISO 형식)
  issuedFlag: boolean;
  paidFlag: boolean;
  paidFlagName: string;
  remark: string;
  payAvailableFlag: boolean;
}

export interface GetPostpaidPostpaidHqInvoiceIdForm {
  /** 후입금 상세 [응답] */
  hqInvoiceId: number;
  franchiseId: number;
  type: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // ISO 날짜 문자열
  issuedFlag: boolean;
  paidFlag: boolean;
  issuedAt: string | null;
  paidAt: string | null;
  remark: string | null;
  ordersId: number | null;
  repairId: number | null;
  createdAt: string | null;
  updatedAt: string | null;
  mgtKey: string | null;
  taxType: number;
  centerName: string;
  typeName: string;
}

export interface PostPostpaidPayOffPostpaidApiForm {
  /** 후입금 납부 [요청] */
  hqInvoiceIds: number[];
  franchiseId: number | null;
  amount: number;
  userId: number | null;
}
export const defaultPostPostpaidPayOffPostpaidApiForm: PostPostpaidPayOffPostpaidApiForm =
  {
    hqInvoiceIds: [],
    franchiseId: null,
    amount: 0,
    userId: null,
  };
