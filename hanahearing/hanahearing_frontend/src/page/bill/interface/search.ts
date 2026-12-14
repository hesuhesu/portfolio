import { z } from 'zod';
import dayjs from 'dayjs';

// 목록 검색 파라미터
export const BillListSearchParamSchema = z.object({
  limit: z.number(),
  pageNo: z.number(),
  franchiseId: z.number(),
  startAt: z.string().nonempty('시작 기간은 필수입니다.'),
  endAt: z.string().nonempty('종료 기간은 필수입니다.'),
  sortBy: z.string().nullable().optional(),
  sortDir: z.enum(['asc', 'desc']).nullable().optional(),
});
export type BillListSearchParamType = z.infer<typeof BillListSearchParamSchema>;
export const defaultBillListSearchParam: BillListSearchParamType = {
  limit: 10,
  pageNo: 1,
  franchiseId: 0,
  startAt: dayjs().startOf('month').subtract(1, 'month').format('YYYY-MM'),
  endAt: dayjs().startOf('month').format('YYYY-MM'),
  sortBy: null,
  sortDir: null,
};

// 청구서 목록
export const BillInvoiceListElementSchema = z.object({
  index: z.number(),
  invoiceHeaderId: z.number(),
  title: z.string(),
  year: z.number(),
  month: z.number(),
  issueDate: z.string(),
});
export type BillInvoiceListElementType = z.infer<
  typeof BillInvoiceListElementSchema
>;
export const defaultBillInvoiceListElement: BillInvoiceListElementType = {
  index: 0,
  invoiceHeaderId: 0,
  title: '',
  year: 0,
  month: 0,
  issueDate: '',
};

export const BillInvoiceListMapSchema = z.object({
  invoiceSimpleDataList: z.array(BillInvoiceListElementSchema),
  totalCount: z.number(),
});
export type BillInvoiceListMapType = z.infer<typeof BillInvoiceListMapSchema>;
export const defaultBillInvoiceListMap: BillInvoiceListMapType = {
  invoiceSimpleDataList: [],
  totalCount: 0,
};

// 청구서 상세
export const BillInvoiceDetailElementSchema = z.object({
  manufacturerName: z.string(),
  price: z.number(),
});
export type BillInvoiceDetailElementType = z.infer<
  typeof BillInvoiceDetailElementSchema
>;
export const defaultBillInvoiceDetailElement: BillInvoiceDetailElementType = {
  manufacturerName: '',
  price: 0,
};

export const BillInvoiceDetailSchema = z.array(BillInvoiceDetailElementSchema);
export type BillInvoiceDetailType = z.infer<typeof BillInvoiceDetailSchema>;
export const defaultBillInvoiceDetail: BillInvoiceDetailType = [];

// 명세서 목록
export const BillSpecListElementSchema = z.object({
  title: z.string(),
  tradeStatementId: z.number(),
  issueDate: z.string(),
  issuedFlag: z.string(),
  franchiseId: z.number().optional(),
});
export type BillSpecListElementType = z.infer<typeof BillSpecListElementSchema>;
export const defaultBillSpecListElement: BillSpecListElementType = {
  title: '',
  tradeStatementId: 0,
  issueDate: '',
  franchiseId: 0,
  issuedFlag: 'N',
};

export const BillSpecListMapSchema = z.object({
  list: z.array(BillSpecListElementSchema),
  totalCount: z.number(),
});
export type BillSpecListMapType = z.infer<typeof BillSpecListMapSchema>;
export const defaultBillSpecListMap: BillSpecListMapType = {
  list: [],
  totalCount: 0,
};

// 청구서 조회 검색 [요청]
export interface GetHqInvoiceStatementApiForm {
  franchiseId: number | null;
  fromDate: string;
  toDate: string;
  limit: number;
  pageNo: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetHqInvoiceStatementApiForm: GetHqInvoiceStatementApiForm =
  {
    franchiseId: null,
    fromDate: dayjs().startOf('month').subtract(1, 'month').format('YYYY-MM'),
    toDate: dayjs().startOf('month').format('YYYY-MM'),
    limit: 10,
    pageNo: 1,
    sortBy: null,
    sortDir: null,
  };

// 청구서 조회 검색 [응답]
export interface GetHqInvoiceStatementFormItem {
  hqInvoiceStatementId: number;
  franchiseId: number;
  centerName: string;
  remark: string;
  invoiceName: string;
  statementMonth: string; // 날짜 형식 문자열 (예: "2025-09-04")
}

export interface GetHqInvoiceStatementForm {
  list: GetHqInvoiceStatementFormItem[];
  totalCount: number;
}

// 청구서 상세 조회 [응답]
export interface GetHqInvoiceStatementHqInvoiceStatementIdFormHeader {
  hqInvoiceStatementId: number;
  franchiseId: number;
  statementMonth: string; // 예: "2025-09-04"
  totalAmount: number;
  totalQuantity: number;
  paidFlag: boolean;
  paidAt: string; // ISO datetime string
  remark: string;
  deleteFlag: boolean;
  issuedAt: string; // ISO datetime string
}

export interface GetHqInvoiceStatementHqInvoiceStatementIdFormItem {
  hqInvoiceStatementItemId: number;
  hqInvoiceStatementId: number;
  hqInvoiceId: number;
  type: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // 예: "2025-09-04"
  paidFlag: boolean;
}

export interface GetHqInvoiceStatementHqInvoiceStatementIdForm {
  header: GetHqInvoiceStatementHqInvoiceStatementIdFormHeader;
  items: GetHqInvoiceStatementHqInvoiceStatementIdFormItem[];
}

// 가맹점 월별 청구서 생성 [요청]
export interface PostHqInvoiceStatementFranchiseIdApiForm {
  franchiseId: number | string;
  statementMonth: string; // 예: "2025-09-01"
  remark: string;
}
export const defaultPostHqInvoiceStatementFranchiseIdApiForm: PostHqInvoiceStatementFranchiseIdApiForm =
  {
    franchiseId: '',
    statementMonth: dayjs().format('YYYY-MM'),
    remark: '',
  };

// 가맹점 월별 청구서 생성 [응답]
export interface PostHqInvoiceStatementFranchiseIdFormHeader {
  hqInvoiceStatementId: number;
  franchiseId: number;
  statementMonth: string; // 예: "2025-09-04"
  totalAmount: number;
  totalQuantity: number;
  paidFlag: boolean;
  paidAt: string; // ISO datetime string
  remark: string;
  deleteFlag: boolean;
  issuedAt: string; // ISO datetime string
}
export interface PostHqInvoiceStatementFranchiseIdFormItem {
  hqInvoiceStatementItemId: number;
  hqInvoiceStatementId: number;
  hqInvoiceId: number;
  type: string;
  brand: string;
  content: string;
  quantity: number;
  amount: number;
  invoiceDate: string; // 예: "2025-09-04"
  paidFlag: boolean;
}
export interface PostHqInvoiceStatementFranchiseIdForm {
  header: PostHqInvoiceStatementFranchiseIdFormHeader;
  items: PostHqInvoiceStatementFranchiseIdFormItem[];
}
