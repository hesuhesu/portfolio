/**
 * 수입신고 엑셀 업로드 - 요청
 * POST /api/declaration/upload
 */
export interface PostDeclarationUploadApiForm {
  file: File | null;
}

export const defaultPostDeclarationUploadApiForm: PostDeclarationUploadApiForm =
  {
    file: null,
  };

import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 수입신고 목록 조회 - 요청
 * GET /api/declaration
 */
export interface GetDeclarationApiForm {
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  searchKeyword?: string;
  transactionType?: string;
  importType?: string;
  /** 컬럼별 다중 필터 (AND). API 전송 시 JSON 문자열로 직렬화 */
  searchField?: SearchFieldItem[];
}

export const defaultGetDeclarationApiForm: GetDeclarationApiForm = {
  page: '1',
  size: '20',
  sortBy: 'id',
  sortDirection: 'DESC',
  searchKeyword: '',
  transactionType: '',
  importType: '',
  searchField: [],
};

/**
 * 수입신고 목록 조회 - 응답
 * GET /api/declaration
 */
export interface GetDeclarationForm {
  contents?: GetDeclarationFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}

export interface GetDeclarationFormContents {
  id?: number;
  /** 삭제 키 — 관리번호 */
  managementNo?: string;
  declarationNo?: string;
  tradePartnerCode?: string;
  tradePartnerCompanyName?: string;
  transactionType?: string;
  importType?: string;
  paymentMethod?: string;
  blNo?: string;
  incoterms?: string;
  paymentCurrency?: string;
  paymentAmount?: number;
  usdExchangeRate?: number;
  paymentCurrencyExchangeRate?: number;
  totalPackageQty?: number;
  packageQtyUnit?: string;
  totalWeight?: number;
  weightUnit?: string;
  fileNo2?: string;
  lineNo?: string;
  hsCode?: string;
  tariffType?: string;
  standardItemName?: string;
  tradeItemName?: string;
  customsDutyAppliedRate?: number;
  originCountryCode?: string;
  originMarkingYn?: string;
  originMarkingMethod?: string;
  originMarkingExemptionReason?: string;
  originMarkingDeterminationMethod?: string;
  lineNo2?: string;
  rowNo?: string;
  spec1?: string;
  spec2?: string;
  spec3?: string;
  component1?: string;
  component2?: string;
  component3?: string;
  itemQuantity?: number;
  itemQuantityUnit?: string;
  unitPrice?: number;
  amount?: number;
}

/**
 * 수입신고 행 삭제 - 요청
 * DELETE /api/declaration
 */
export interface DeleteDeclarationApiForm {
  managementNo: string;
  lineNo: string;
  rowNo: string;
}

export const defaultDeleteDeclarationApiForm: DeleteDeclarationApiForm = {
  managementNo: '',
  lineNo: '',
  rowNo: '',
};

/**
 * 수입신고 엑셀 업로드 - 응답
 * POST /api/declaration/upload
 */
export interface PostDeclarationUploadForm {
  fileId?: number;
  fileName?: string;
  headerCount?: number;
  lineCount?: number;
  insertedSpecCount?: number;
  processedCount?: number;
  uploadedAt?: string;
  ruleEvaluations?: PostDeclarationUploadFormRuleEvaluations[];
}

export interface PostDeclarationUploadFormRuleEvaluations {
  invoiceNo?: string;
  progressStatusId?: number;
  evaluatedRuleCount?: number;
  outOfRangeCount?: number;
  riskScore?: number;
  degree?: string;
  status?: string;
}
