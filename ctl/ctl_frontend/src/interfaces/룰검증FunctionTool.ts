import dayjs from 'dayjs';

/**
 * DR Order No prefix 시작/끝 검사 - 요청
 * POST /api/progress/rule-tools/order-no-prefix-check
 */
export interface PostProgressRuleToolsOrderNoPrefixCheckApiForm {
  invoiceNo: string;
  prefix: string;
}

export const defaultPostProgressRuleToolsOrderNoPrefixCheckApiForm: PostProgressRuleToolsOrderNoPrefixCheckApiForm =
  {
    invoiceNo: '',
    prefix: '',
  };

/**
 * SSE 자기 자신 알림 전송 - 요청
 * POST /api/progress/rule-tools/notify-self
 */
export interface PostProgressRuleToolsNotifySelfApiForm {
  type: string;
  message: string;
}

export const defaultPostProgressRuleToolsNotifySelfApiForm: PostProgressRuleToolsNotifySelfApiForm =
  {
    type: '',
    message: '',
  };

/**
 * 시리즈 파트 체크 - 요청
 * POST /api/progress/rule-tools/material-no-exists
 */
export interface PostProgressRuleToolsMaterialNoExistsApiForm {
  materialNos: string[];
}

export const defaultPostProgressRuleToolsMaterialNoExistsApiForm: PostProgressRuleToolsMaterialNoExistsApiForm =
  {
    materialNos: [],
  };

/**
 * INV/DR Line별 HTS 앞자리 비교 - 요청
 * POST /api/progress/rule-tools/inv-dr-hts-compare
 */
export interface PostProgressRuleToolsInvDrHtsCompareApiForm {
  invoiceNo: string;
  prefixLength?: string;
  invLines: PostProgressRuleToolsInvDrHtsCompareApiFormInvLines[];
}
export interface PostProgressRuleToolsInvDrHtsCompareApiFormInvLines {
  lineNo: string;
  hts: string;
}

export const defaultPostProgressRuleToolsInvDrHtsCompareApiForm: PostProgressRuleToolsInvDrHtsCompareApiForm =
  {
    invoiceNo: '',
    prefixLength: '',
    invLines: [],
  };

/**
 * INV와 DR 숫자 비교 - 요청
 * POST /api/progress/rule-tools/inv-dr-compare
 */
export interface PostProgressRuleToolsInvDrCompareApiForm {
  invoiceNo: string;
}

export const defaultPostProgressRuleToolsInvDrCompareApiForm: PostProgressRuleToolsInvDrCompareApiForm =
  {
    invoiceNo: '',
  };

/**
 * 회사명 조회 - 요청
 * POST /api/progress/rule-tools/company-name
 */
export interface PostProgressRuleToolsCompanyNameApiForm {
  companyId: string;
}

export const defaultPostProgressRuleToolsCompanyNameApiForm: PostProgressRuleToolsCompanyNameApiForm =
  {
    companyId: '',
  };

/**
 * BL/PL pieces 비교 - 요청
 * POST /api/progress/rule-tools/bl-pl-pieces-compare
 */
export interface PostProgressRuleToolsBlPlPiecesCompareApiForm {
  blPieces: string;
  plPieces: string;
}

export const defaultPostProgressRuleToolsBlPlPiecesCompareApiForm: PostProgressRuleToolsBlPlPiecesCompareApiForm =
  {
    blPieces: '',
    plPieces: '',
  };

export interface PostProgressRuleToolsOrderNoPrefixCheckFormItems {
  lineNo?: string;
  orderNo?: string;
  startsWithPrefix?: boolean;
  endsWithPrefix?: boolean;
}

export interface PostProgressRuleToolsMaterialNoExistsFormItems {
  lineNo?: string;
  orderNo?: string;
  startsWithPrefix?: boolean;
  endsWithPrefix?: boolean;
}

export interface PostProgressRuleToolsInvDrHtsCompareFormItems {
  lineNo?: string;
  orderNo?: string;
  startsWithPrefix?: boolean;
  endsWithPrefix?: boolean;
}

export interface PostProgressRuleToolsInvDrCompareFormLinesQuantity {
  invoiceValue?: string;
  dailyReportValue?: string;
  exactMatched?: boolean;
  differenceAmount?: string;
  differencePercent?: string;
}

export interface PostProgressRuleToolsInvDrCompareFormLinesUnitPrice {
  invoiceValue?: string;
  dailyReportValue?: string;
  exactMatched?: boolean;
  differenceAmount?: string;
  differencePercent?: string;
}

export interface PostProgressRuleToolsInvDrCompareFormLinesExtendedPrice {
  invoiceValue?: string;
  dailyReportValue?: string;
  exactMatched?: boolean;
  differenceAmount?: string;
  differencePercent?: string;
}

export interface PostProgressRuleToolsInvDrCompareFormLines {
  lineNo?: string;
  materialNo?: string;
  matchedDrLineNo?: string;
  lineMatched?: boolean;
  quantity?: PostProgressRuleToolsInvDrCompareFormLinesQuantity;
  unitPrice?: PostProgressRuleToolsInvDrCompareFormLinesUnitPrice;
  extendedPrice?: PostProgressRuleToolsInvDrCompareFormLinesExtendedPrice;
}

export interface PostProgressRuleToolsInvDrCompareFormInvoiceTotal {
  invoiceValue?: string;
  dailyReportValue?: string;
  exactMatched?: boolean;
  differenceAmount?: string;
  differencePercent?: string;
}
