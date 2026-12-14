/**
 * @file 신고서 업로드 — 컬럼·표시 필드 정의
 * @description GET /api/declaration 응답 키 기준 (sortBy와 동일)
 */
import type { GetDeclarationFormContents } from '../../../../interfaces/수입신고';

export type DeclarationListColumnKey = keyof GetDeclarationFormContents;

export type DeclarationListColumn = {
  key: DeclarationListColumnKey;
  label: string;
  width: string;
  /** 서버 정렬 가능 여부 */
  sortable?: boolean;
  /** 숫자 콤마 표시 */
  numeric?: boolean;
};

/** API sortBy 허용 컬럼 */
export const DECLARATION_SORTABLE_KEYS = [
  'id',
  'declarationNo',
  'tradePartnerCode',
  'tradePartnerCompanyName',
  'transactionType',
  'importType',
  'paymentMethod',
  'blNo',
  'incoterms',
  'paymentAmount',
  'fileNo2',
  'lineNo',
  'lineNo2',
  'rowNo',
  'hsCode',
  'standardItemName',
  'tradeItemName',
  'originCountryCode',
  'unitPrice',
  'amount',
] as const;

export type DeclarationSortKey = (typeof DECLARATION_SORTABLE_KEYS)[number];

export const DECLARATION_LIST_COLUMNS: DeclarationListColumn[] = [
  { key: 'declarationNo', label: '신고번호', width: '130px', sortable: true },
  {
    key: 'tradePartnerCode',
    label: '무역거래처코드',
    width: '130px',
    sortable: true,
  },
  {
    key: 'tradePartnerCompanyName',
    label: '무역거래처상호',
    width: '170px',
    sortable: true,
  },
  { key: 'transactionType', label: '거래구분', width: '100px', sortable: true },
  { key: 'importType', label: '수입종류', width: '100px', sortable: true },
  { key: 'paymentMethod', label: '결제방법', width: '100px', sortable: true },
  { key: 'blNo', label: 'B/L번호', width: '140px', sortable: true },
  { key: 'incoterms', label: '인도조건', width: '110px', sortable: true },
  { key: 'paymentCurrency', label: '결제통화단위', width: '110px' },
  {
    key: 'paymentAmount',
    label: '입력결제금액',
    width: '130px',
    sortable: true,
    numeric: true,
  },
  { key: 'usdExchangeRate', label: 'USD환율', width: '100px', numeric: true },
  {
    key: 'paymentCurrencyExchangeRate',
    label: '결제통화단위환율',
    width: '130px',
    numeric: true,
  },
  {
    key: 'totalPackageQty',
    label: '총포장수량',
    width: '110px',
    numeric: true,
  },
  { key: 'packageQtyUnit', label: '포장수량단위', width: '110px' },
  { key: 'totalWeight', label: '총중량', width: '100px', numeric: true },
  { key: 'weightUnit', label: '중량단위', width: '100px' },
  { key: 'fileNo2', label: '파일번호2', width: '110px', sortable: true },
  { key: 'lineNo', label: '란번호', width: '90px', sortable: true },
  { key: 'hsCode', label: '세번부호', width: '110px', sortable: true },
  { key: 'tariffType', label: '세율구분', width: '100px' },
  {
    key: 'standardItemName',
    label: '표준품명',
    width: '150px',
    sortable: true,
  },
  { key: 'tradeItemName', label: '거래품명', width: '150px', sortable: true },
  {
    key: 'customsDutyAppliedRate',
    label: '관세실행세율',
    width: '120px',
    numeric: true,
  },
  {
    key: 'originCountryCode',
    label: '원산지 코드',
    width: '120px',
    sortable: true,
  },
  { key: 'originMarkingYn', label: '원산지표시유무', width: '130px' },
  { key: 'originMarkingMethod', label: '원산지표시방법', width: '140px' },
  {
    key: 'originMarkingExemptionReason',
    label: '원산지표시면제사유',
    width: '160px',
  },
  {
    key: 'originMarkingDeterminationMethod',
    label: '원산지표시결정방법',
    width: '160px',
  },
  { key: 'lineNo2', label: '란번호2', width: '90px', sortable: true },
  { key: 'rowNo', label: '행번호', width: '90px', sortable: true },
  { key: 'spec1', label: '규격1', width: '110px' },
  { key: 'spec2', label: '규격2', width: '110px' },
  { key: 'spec3', label: '규격3', width: '110px' },
  { key: 'component1', label: '성분1', width: '110px' },
  { key: 'component2', label: '성분2', width: '110px' },
  { key: 'component3', label: '성분3', width: '110px' },
  {
    key: 'itemQuantity',
    label: '수량_1',
    width: '100px',
    numeric: true,
  },
  { key: 'itemQuantityUnit', label: '수량단위_1', width: '110px' },
  {
    key: 'unitPrice',
    label: '단가',
    width: '110px',
    sortable: true,
    numeric: true,
  },
  {
    key: 'amount',
    label: '금액',
    width: '120px',
    sortable: true,
    numeric: true,
  },
];

export const DECLARATION_LIST_PAGE_SIZE = 20;

export const DECLARATION_LIST_PATH =
  'shipping-document-management/declaration-upload';

/** 체크박스 + No. + 데이터 컬럼 */
export const DECLARATION_TABLE_COL_SPAN =
  DECLARATION_LIST_COLUMNS.length + 2;
