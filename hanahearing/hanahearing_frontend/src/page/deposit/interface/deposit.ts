import dayjs from 'dayjs';

export interface GetDepositApiForm {
  franchiseId: number | null;
  type: string;
  startDate: string;
  endDate: string;
  page: number;
  size: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetDepositApiForm: GetDepositApiForm = {
  franchiseId: null,
  type: '',
  startDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
  page: 1,
  size: 10,
  sortBy: null,
  sortDir: null,
};

export interface PostDepositRemarks {
  depositTransactionId: number;
  remarks: string;
}

export interface GetDepositDepositId {
  date: string;
  type: string;
  productType: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  paidAmount: number;
}

export interface DepositTransaction {
  refTablePk: number;
  depositTransactionId: number;
  franchiseId: number;
  franchiseName: string;
  type: 'DEPOSIT' | 'SPEND' | 'CANCEL_DEPOSIT' | 'REFUND';
  amount: number;
  balance: number;
  name: string;
  occurredAt: string; // ISO 8601 날짜 문자열
  taxInvoiceIssued: string | null;
  remarks: string;
}
export interface GetDepositForm {
  total: number;
  data: DepositTransaction[];
  sum: string;
}

export interface PostDepositSpendApiForm {
  franchiseId: number | null;
  amount: number;
  userId: number | null;
  refTableName: string;
  refTablePk: number[];
  taxInvoiceIssued: string | null;
}
export const defaultPostDepositSpendApiForm: PostDepositSpendApiForm = {
  franchiseId: null,
  amount: 0,
  userId: null,
  refTableName: '',
  refTablePk: [],
  taxInvoiceIssued: null,
};
