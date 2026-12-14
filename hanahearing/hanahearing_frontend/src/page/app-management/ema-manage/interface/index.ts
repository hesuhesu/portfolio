// 질문 목록 조회 폼
export interface GetEmaQuestionListForm {
  keyword: string;
  isStartOnly: boolean;
  isMultiResponseOnly: boolean;
  showInactive: boolean;
  pageNo: number;
  limit: number;
}

export const defaultGetEmaQuestionListForm: GetEmaQuestionListForm = {
  keyword: '',
  isStartOnly: false,
  isMultiResponseOnly: false,
  showInactive: false,
  pageNo: 1,
  limit: 10,
};

// 질문 응답
export interface EmaQuestionResponse {
  emaQuestionId: number;
  code: string;
  text: string;
  isStart: boolean;
  isMultiResponse: boolean;
  isActive: boolean;
  hasDefaultRule: boolean;
  hasQuestionItems: boolean;
  createdAt: string;
  updatedAt: string;
}

// 질문 목록 응답
export interface EmaQuestionListResponse {
  list: EmaQuestionResponse[];
  totalCount: number;
  pageNo: number;
  limit: number;
}

// 문항 응답
export interface EmaQuestionItemResponse {
  emaQuestionItemId: number;
  emaQuestionId: number;
  text: string;
  value: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// 문항 목록 응답
export interface EmaQuestionItemListResponse {
  list: EmaQuestionItemResponse[];
  totalCount: number;
  pageNo: number;
  limit: number;
}

// 질문 등록 폼
export interface CreateEmaQuestionForm {
  code: string;
  text: string;
  isStart: boolean;
  isMultiResponse: boolean;
}

// 질문 수정 폼
export interface UpdateEmaQuestionForm {
  text: string;
  isStart: boolean;
  isMultiResponse: boolean;
}

// 문항 등록 폼
export interface CreateEmaQuestionItemForm {
  text: string;
  value: number;
}

// 문항 수정 폼
export interface UpdateEmaQuestionItemForm {
  text: string;
  value: number;
}

// 문항 페이지네이션 폼
export interface GetEmaQuestionItemListForm {
  pageNo: number;
  limit: number;
}

// ── 분기 규칙 ──

export interface EmaBranchRuleConditionItem {
  id: number;
  text: string;
  value: number;
}

export interface EmaBranchRuleResponse {
  emaQuestionBranchId: number;
  emaQuestionId: number;
  nextEmaQuestionId: number | null;
  nextQuestionCode: string | null;
  nextQuestionText: string | null;
  isDefault: boolean;
  conditionType: string | null;
  priority: number | null;
  conditionItemIds: number[];
  conditionItems: EmaBranchRuleConditionItem[];
  hasExistingDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEmaBranchRuleForm {
  isDefault: boolean;
  nextEmaQuestionId: number | null;
  conditionType: string | null;
  priority: number | null;
  conditionItemIds: number[];
}

export interface UpdateEmaBranchRuleForm {
  isDefault: boolean;
  nextEmaQuestionId: number | null;
  conditionType: string | null;
  priority: number | null;
  conditionItemIds: number[];
}

// ── 월간 리포트 설정 (통계 설정) ──

export interface EmaStatConfigResponse {
  statConfigId: number;
  statName: string;
  statType: 'AVG' | 'COUNT';
  groupQuestionId: number;
  groupQuestionCode: string;
  groupQuestionText: string;
  targetQuestionId: number | null;
  targetQuestionCode: string | null;
  targetQuestionText: string | null;
  priority: number;
  updatedAt: string;
}

export interface UpdateEmaStatConfigForm {
  statName: string;
  statType: 'AVG' | 'COUNT';
  groupQuestionId: number;
  targetQuestionId: number | null;
}
