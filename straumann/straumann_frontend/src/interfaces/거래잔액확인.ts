/**
 * 거래처별 거래잔액 내역 조회 - 요청
 * GET /api/vendor/balance
 */
export interface GetVendorBalanceApiForm {
  code: string;
  size: number | null;
  page: number | null;
}

export const defaultGetVendorBalanceApiForm: GetVendorBalanceApiForm = {
  code: '',
  size: 100,
  page: 1,
};

/**
 * 거래처별 거래잔액 내역 조회 - 응답
 * GET /api/vendor/balance
 */
export interface GetVendorBalanceForm {
  list: GetVendorBalanceFormList[];
  page: number | null;
  size: number | null;
  totalCount: number | null;
  totalPage: number | null;
}

/**
 * 거래 잔액 파일 업로드 - 요청
 * POST /api/vendor/balance
 */
export interface PostVendorBalanceApiForm {
  file: File | null;
}
export const defaultPostVendorBalanceApiForm: PostVendorBalanceApiForm = {
  file: null,
};

export interface GetVendorBalanceFormList {
  id: number;
  identifyKey: string | null;
  totalBalance: number | null;
  withIn90Days: number | null;
  days91_120Balance: number | null;
  days121_150Balance: number | null;
  days151_180Balance: number | null;
  days181_210Balance: number | null;
  over211DaysBalance: number | null;
  baseDate: string;
  createdAt: string | null;
}

/**
 * 거래처별 거래잔액 내역 삭제 - 요청
 * DELETE /api/vendor/balance
 */
export interface DeleteVendorBalanceApiForm {
  id: number | null;
}

export const defaultDeleteVendorBalanceApiForm: DeleteVendorBalanceApiForm = {
  id: null,
};

/**
 * identifyKey 기준 거래잔액 내역 삭제 - 요청
 * DELETE /api/vendor/balance/identify-key
 */
export interface DeleteVendorBalanceIdentifyKeyApiForm {
  identifyKey: string | null;
}

export const defaultDeleteVendorBalanceIdentifyKeyApiForm: DeleteVendorBalanceIdentifyKeyApiForm =
  {
    identifyKey: null,
  };
