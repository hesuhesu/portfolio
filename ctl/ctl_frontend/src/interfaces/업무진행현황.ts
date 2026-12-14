import dayjs from 'dayjs';
import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 업무 진행 현황 목록 조회 - 요청
 * GET /api/progress
 */
export interface GetProgressApiForm {
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  startDate?: string;
  endDate?: string;
  degree?: string;
  status?: string;
  searchKeyword?: string;
  /** 컬럼별 다중 필터 (AND). API 전송 시 JSON 문자열로 직렬화 */
  searchField?: SearchFieldItem[];
}

export const defaultGetProgressApiForm: GetProgressApiForm = {
  page: '1',
  size: '10',
  sortBy: 'validationDatetime',
  sortDirection: 'DESC',
  startDate: '',
  endDate: '',
  degree: '',
  status: '',
  searchKeyword: '',
  searchField: [],
};

/**
 * 업무 진행 현황 목록 조회 - 응답
 * GET /api/progress
 */
export interface GetProgressForm {
  contents?: GetProgressFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
  statistics?: GetProgressFormStatistics;
}
export interface GetProgressFormContentsRuleDecisionsItems {
  ruleId?: string;
  condition?: string;
  detail?: string;
  reason?: string;
  decision?: string;
  riskScore?: number;
  weight?: number;
}

export interface GetProgressFormContentsRuleDecisions {
  items?: GetProgressFormContentsRuleDecisionsItems[];
}

export interface GetProgressFormContents {
  id?: number;
  invoiceNo?: string;
  billOfLandingNumber?: string;
  companyName?: string;
  degree?: string;
  status?: string;
  isEmergency?: boolean;
  validationDatetime?: string;
  ruleDecisions?: GetProgressFormContentsRuleDecisions;
}

export interface GetProgressFormStatistics {
  total?: number;
  waitingCount?: number;
  completeCount?: number;
  autoCount?: number;
  requestCount?: number;
}

/**
 * 업무 진행 현황 상세 조회 - 요청
 * GET /api/progress/{id}/detail
 */
export interface GetProgressIdDetailApiForm {
  id: string | number | null;
}

export const defaultGetProgressIdDetailApiForm: GetProgressIdDetailApiForm = {
  id: '',
};

/**
 * 업무 진행 현황 상세 조회 - 응답
 * GET /api/progress/{id}/detail
 */
export interface GetProgressIdDetailForm {
  info?: GetProgressIdDetailFormInfo;
  ruleDecisions?: GetProgressIdDetailFormRuleDecisions;
  originDataComparisons?: GetProgressIdDetailFormOriginDataComparisons;
  recentDeclarationMatches?: GetProgressIdDetailFormRecentDeclarationMatches;
  /** 신고서 사전검증 (COMPLETE/AUTO 업로드 매칭 시). 없으면 null */
  declarationPrevalidation?: GetProgressIdDetailFormDeclarationPrevalidation | null;
}
export interface GetProgressIdDetailFormInfo {
  invoiceNo?: string;
  billOfLandingNumber?: string;
  companyName?: string;
  validationDatetime?: string;
  degree?: string;
}

export interface GetProgressIdDetailFormRuleDecisionsItems {
  ruleId?: string;
  condition?: string;
  detail?: string;
  reason?: string;
  decision?: string;
  riskScore?: number;
  weight?: number;
}

export interface GetProgressIdDetailFormRuleDecisions {
  items?: GetProgressIdDetailFormRuleDecisionsItems[];
}

export interface GetProgressIdDetailFormOriginDataComparisonsInvDrHeaderItems {
  fieldKey?: string;
  fieldLabel?: string;
  matched?: boolean;
  leftValue?: string;
  rightValue?: string;
  rightSourceLabel?: string;
  rightFieldLabel?: string;
  currentValue?: string;
  masterFieldLabel?: string;
  masterValue?: string;
  masterStatus?: string;
}

export interface GetProgressIdDetailFormOriginDataComparisonsInvDrMaterialLines {
  lineNo?: string;
  materialNo?: string;
  items?: GetProgressIdDetailFormOriginDataComparisonsInvDrHeaderItems[];
}

export interface GetProgressIdDetailFormOriginDataComparisonsInvDr {
  headerItems?: GetProgressIdDetailFormOriginDataComparisonsInvDrHeaderItems[];
  materialLines?: GetProgressIdDetailFormOriginDataComparisonsInvDrMaterialLines[];
}

export interface GetProgressIdDetailFormOriginDataComparisonsInvInternalSummary {
  matched?: boolean;
  title?: string;
  detailText?: string;
  lineSum?: number;
  invoiceTotal?: number;
}

export interface GetProgressIdDetailFormOriginDataComparisons {
  invDr?: GetProgressIdDetailFormOriginDataComparisonsInvDr;
  blPlItems?: GetProgressIdDetailFormOriginDataComparisonsInvDrHeaderItems[];
  /** INV 내부 검증 summary — 없으면 null */
  invInternalSummary?: GetProgressIdDetailFormOriginDataComparisonsInvInternalSummary | null;
  /** Part Master 비교 (현재 서버는 빈 배열) */
  partItems?: GetProgressIdDetailFormOriginDataComparisonsInvDrHeaderItems[];
}

/** INV ↔ 신고서 숫자 비교 (단가 등) */
export interface GetProgressIdDetailFormRecentDeclarationMatchesNumericCompare {
  invoiceValue?: string;
  declarationValue?: string;
  exactMatched?: boolean;
  differenceAmount?: string;
  differencePercent?: string;
}

/**
 * 파트마스터 ↔ 신고서 세번 비교
 * (Part number = 규격1 로 조회한 파트마스터 HS CODE vs 신고서 hs_code)
 */
export interface GetProgressIdDetailFormRecentDeclarationMatchesHsCodeCompare {
  partMasterValue?: string;
  declarationValue?: string;
  exactMatched?: boolean;
}

/** 라인별 최근 수입 신고 규격1 매칭 결과 */
export interface GetProgressIdDetailFormRecentDeclarationMatchesItems {
  lineNo?: string;
  materialNo?: string;
  matched?: boolean;
  matchedSpec1?: string;
  declarationNo?: string;
  managementNo?: string;
  approvalDate?: string;
  declarationLineNo?: string;
  declarationRowNo?: string;
  unitPrice?: GetProgressIdDetailFormRecentDeclarationMatchesNumericCompare;
  /** 세번 비교 — 파트마스터 HS CODE vs 신고서 */
  hsCode?: GetProgressIdDetailFormRecentDeclarationMatchesHsCodeCompare;
}

/**
 * 최근 수입 신고 판단 기준 (오늘-1년)
 * INV material_no ↔ import_declaration_spec.spec_1
 */
export interface GetProgressIdDetailFormRecentDeclarationMatches {
  fromDate?: string;
  toDate?: string;
  invoiceMaterialCount?: number;
  matchedCount?: number;
  items?: GetProgressIdDetailFormRecentDeclarationMatchesItems[];
}

/** 신고서 사전검증 — 필드 단위 비교 */
export interface GetProgressIdDetailFormDeclarationPrevalidationField {
  fieldKey?: string;
  fieldLabel?: string;
  /** 기준값 (DR/PM/고정) */
  leftValue?: string;
  /** 신고서 값 */
  rightValue?: string;
  matched?: boolean;
}

/** 신고서 사전검증 — 란·행 */
export interface GetProgressIdDetailFormDeclarationPrevalidationRow {
  rowNo?: string;
  fields?: GetProgressIdDetailFormDeclarationPrevalidationField[];
}

/** 신고서 사전검증 — 란 */
export interface GetProgressIdDetailFormDeclarationPrevalidationLine {
  lineNo?: string;
  fields?: GetProgressIdDetailFormDeclarationPrevalidationField[];
  rows?: GetProgressIdDetailFormDeclarationPrevalidationRow[];
}

/**
 * 신고서 사전검증 (COMPLETE/AUTO 업로드 매칭 시)
 * 없으면 null — 프론트에서 탭 미표시
 */
export interface GetProgressIdDetailFormDeclarationPrevalidation {
  id?: number;
  declarationNo?: string;
  invoiceNo?: string;
  fullyMatched?: boolean;
  createdAt?: string;
  commonFields?: GetProgressIdDetailFormDeclarationPrevalidationField[];
  lines?: GetProgressIdDetailFormDeclarationPrevalidationLine[];
}
