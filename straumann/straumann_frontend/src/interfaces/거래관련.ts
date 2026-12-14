import dayjs from 'dayjs';

/**
 * 거래 내역 조회 - 요청
 * GET /api/vendor/transaction
 */
export interface GetVendorTransactionApiForm {
  limit: number | null;
  page: number | null;
  startYear: string | null;
  startMonth: string | null;
  endYear: string | null;
  endMonth: string | null;
  code: string;
}

export const defaultGetVendorTransactionApiForm: GetVendorTransactionApiForm = {
  limit: 100,
  page: 1,
  startYear: dayjs().startOf('year').format('YYYY'),
  startMonth: dayjs().startOf('year').format('MM'),
  endYear: dayjs().endOf('year').format('YYYY'),
  endMonth: dayjs().format('MM'),
  code: '',
};

/**
 * 거래 내역 조회 - 응답
 * GET /api/vendor/transaction
 */
export interface GetVendorTransactionForm {
  list: GetVendorTransactionFormList[];
  page: number | null;
  size: number | null;
  totalCount: number | null;
  totalPage: number | null;
}

/**
 * 거래 관련 엑셀 파일 업로드 - 요청
 * POST /api/vendor/transaction
 */
export interface PostVendorTransactionApiForm {
  balance: File | null;
  sale: File | null;
  payment: File | null;
}

export const defaultPostVendorTransactionApiForm: PostVendorTransactionApiForm =
  {
    balance: null,
    sale: null,
    payment: null,
  };

export interface GetVendorTransactionFormList {
  id: number | null;
  transactionType: string | null;
  identifyKey: string | null;
  calendarDay: string;
  material: string;
  invoicedAmount: number | null;
  invoicedQuantity: number | null;
  pricePerUnit: number | null;
  initialBalance: number | null;
  payment: number | null;
  currentBalance: number | null;
  createdAt: string | null;
}

/**
 * 거래 내역 엑셀 다운로드 - 요청
 * GET /api/vendor/transaction/excel
 */
export interface GetVendorTransactionExcelApiForm {
  limit: number | null;
  page: number | null;
  startYear: string | null;
  startMonth: string | null;
  endYear: string | null;
  endMonth: string | null;
  code: string;
}

export const defaultGetVendorTransactionExcelApiForm: GetVendorTransactionExcelApiForm =
  {
    limit: null,
    page: null,
    startYear: null,
    startMonth: null,
    endYear: null,
    endMonth: null,
    code: '',
  };

/**
 * 거래 내역 엑셀 다운로드 - 응답
 * GET /api/vendor/transaction/excel
 */
export interface GetVendorTransactionExcelForm {}

/**
 * 거래 내역 pdf 다운로드 - 요청
 * GET /api/vendor/transaction/pdf
 */
export interface GetVendorTransactionPdfApiForm {
  limit: number | null;
  page: number | null;
  startYear: string | null;
  startMonth: number | null;
  endYear: string | null;
  endMonth: number | null;
  code: string | null;
}

export const defaultGetVendorTransactionPdfApiForm: GetVendorTransactionPdfApiForm =
  {
    limit: null,
    page: null,
    startYear: null,
    startMonth: null,
    endYear: null,
    endMonth: null,
    code: '',
  };

/**
 * 거래 내역 pdf 다운로드 - 응답
 * GET /api/vendor/transaction/pdf
 */
export interface GetVendorTransactionPdfForm {}

/**
 * 거래 내역 삭제 - 요청
 * DELETE /api/vendor/transaction
 */
export interface DeleteVendorTransactionApiForm {
  transactionType: string | null;
  id: number | null;
}

export const defaultDeleteVendorTransactionApiForm: DeleteVendorTransactionApiForm =
  {
    transactionType: '',
    id: null,
  };

/**
 * identifyKey 기준 거래 내역 삭제 - 요청
 * DELETE /api/vendor/transaction/identify-key
 */
export interface DeleteVendorTransactionIdentifyKeyApiForm {
  transactionType: string | null;
  identifyKey: string | null;
}

export const defaultDeleteVendorTransactionIdentifyKeyApiForm: DeleteVendorTransactionIdentifyKeyApiForm =
  {
    transactionType: '',
    identifyKey: null,
  };
