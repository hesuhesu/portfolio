import dayjs from 'dayjs';

/**
 * 세금계산서 목록 조회 - 요청
 * GET /api/tax
 */
export interface GetTaxApiForm {
  limit: number;
  page: number;
  code: string;
  year: string;
}

export const defaultGetTaxApiForm: GetTaxApiForm = {
  limit: 100,
  page: 1,
  code: '',
  year: String(dayjs().year()),
};

/**
 * 세금계산서 목록 조회 - 응답
 * GET /api/tax
 */
export interface GetTaxForm {
  list: GetTaxFormList[];
  page: number;
  size: number;
  totalCount: number;
  totalPage: number;
}

/**
 * 세금계산서 파일 업로드 - 요청
 * POST /api/tax
 */
export interface PostTaxApiForm {
  tax: File | null;
}

export const defaultPostTaxApiForm: PostTaxApiForm = {
  tax: null,
};

export interface GetTaxFormList {
  id: number;
  code: string;
  identifyKey: string | null;
  invoiceDate: string;
  docAmount: number;
  baseAmount: number;
  taxAmount: number;
  createdAt: string | null;
}

/**
 * 세금계산서 삭제 - 요청
 * DELETE /api/tax
 */
export interface DeleteTaxApiForm {
  id: number | null;
}

export const defaultDeleteTaxApiForm: DeleteTaxApiForm = {
  id: null,
};

/**
 * identifyKey 기준 세금계산서 내역 삭제 - 요청
 * DELETE /api/tax/identify-key
 */
export interface DeleteTaxIdentifyKeyApiForm {
  identifyKey: string | null;
}

export const defaultDeleteTaxIdentifyKeyApiForm: DeleteTaxIdentifyKeyApiForm = {
  identifyKey: null,
};
