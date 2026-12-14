import dayjs from 'dayjs';

export interface SurveyOption {
  surveyOptionId: number | null;
  surveyQuestionId: number | null;
  optionText: string;
  optionOrder: number;
}
export interface SurveyQuestion {
  surveyQuestionId: number | null;
  surveyId: number | null;
  questionText: string;
  questionType: string; // 예: '객관식', '주관식' 등
  questionOrder: number;
  optionList: SurveyOption[];
}
export interface GetSurveySurveyIdForm {
  surveyId: number | null;
  title: string;
  status: number;
  startDate: string; // ISO date string e.g. '2025-05-19'
  endDate: string;
  description: string;
  questionList: SurveyQuestion[];
}

// ---------------------------------------------------------------------------

export interface SurveyAnswerItem {
  surveyQuestionId: number | null;
  optionIds: number[]; // 객관식일 경우 선택된 옵션 ID 목록
  answerText: string; // 주관식일 경우 응답 텍스트
}

export type GetSurveySurveyIdAnswerForm = {
  [key: string]: SurveyAnswerItem;
};

// ---------------------------------------------------------------------------

export interface GetSurveyApiForm {
  keyword: string;
  fromDate: string;
  toDate: string;
  userId: number | null;
  limit: number;
  pageNo: number;
  inProgressFlag: boolean;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetSurveyApiForm: GetSurveyApiForm = {
  keyword: '',
  fromDate: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
  toDate: dayjs().add(1, 'month').format('YYYY-MM-DD'), // 현재 날짜 + 7일로 초기화
  userId: null,
  limit: 10,
  pageNo: 1,
  inProgressFlag: false,
  sortBy: null,
  sortDir: null,
};

export interface SurveySummary {
  surveyId: number;
  title: string;
  status: number;
  statusName: string;
  surveyPeriod: string; // 예: "2025.05.01 ~ 2025.05.10"
  createdDate: string; // ISO 형식 또는 문자열 날짜
  answeredYn: string; // 'Y' | 'N' 형식일 경우 명시적으로 타입 지정 가능
  viewedCount?: number;
  notViewedCount?: number;
}
export interface GetSurveyForm {
  list: SurveySummary[];
  totalCount: number;
  totalPages?: number;
  pageNo?: number;
  limit?: number;
}

// ---------------------------------------------------------------------------

export interface Answer {
  userId: number;
  surveyOptionId: number;
  answerText: string;
  createdAt: string;
  /** 집계 API: 표시용 센터명 (다중 가맹 시 1건) */
  centerName?: string;
  /** 집계 API: 답변자 이름 */
  userName?: string;
}

export interface Question {
  surveyQuestionId: number;
  questionText: string;
  questionType: string;
  answers: Answer[];
}

export interface SurveyParticipantData {
  franchiseId: number;
  userId: number;
  userName: string;
  role: '2' | '3';
  roleLabel: string;
  participatedAt: string;
}

/** 선택지별 응답자 행 (본사 option-respondents API) */
export interface SurveyOptionRespondentData {
  franchiseId: number;
  centerName: string;
  userId: number;
  userName: string;
  role: string;
  roleLabel: string;
  participatedAt: string;
}

export interface SurveyFranchiseParticipationData {
  franchiseId: number;
  centerName: string;
  firstParticipantName: string | null;
  firstParticipatedAt: string | null;
  isOwnerParticipated: boolean;
  participants?: SurveyParticipantData[];
}

export interface GetSurveySurveyIdAggregationForm {
  surveyId: number;
  title: string;
  questionList: Question[];
  participatedFranchises?: SurveyFranchiseParticipationData[];
  unparticipatedFranchises?: SurveyFranchiseParticipationData[];
  totalFranchiseCount?: number;
  participatedFranchiseCount?: number;
}

// ---------------------------------------------------------------------------

export interface PostSurveyApiForm {
  surveyId: number | null;
  title: string;
  status: number;
  startDate: string; // ISO 형식 날짜 문자열 (예: '2025-05-19')
  endDate: string;
  description: string;
  questionList: SurveyQuestion[];
}
export const defaultPostSurveyApiForm: PostSurveyApiForm = {
  surveyId: null,
  title: '',
  status: 1,
  startDate: dayjs().format('YYYY-MM-DD'), // 현재 날짜로 초기화
  endDate: dayjs().add(1, 'month').format('YYYY-MM-DD'), // 현재 날짜 + 7일로 초기화
  description: '',
  questionList: [],
};
export interface PostSurveyForm {
  surveyId: number;
  title: string;
  status: number;
  startDate: string; // ISO 형식 날짜 문자열 (예: '2025-05-19')
  endDate: string;
  description: string;
  questionList: SurveyQuestion[];
}

// ---------------------------------------------------------------------------

export interface PutSurveySurveyIdApiForm {
  surveyId: number | null;
  title: string;
  status: number;
  startDate: string; // 'YYYY-MM-DD' 형식
  endDate: string;
  description: string;
  questionList: SurveyQuestion[];
}
export const defaultSurveyOption: SurveyOption = {
  surveyOptionId: null,
  surveyQuestionId: null,
  optionText: '',
  optionOrder: 1,
};
export const defaultSurveyQuestion: SurveyQuestion = {
  surveyQuestionId: null,
  surveyId: null,
  questionText: '',
  questionType: '객관식', // 또는 ''
  questionOrder: 1,
  optionList: [{ ...defaultSurveyOption }],
};
export const defaultPutSurveySurveyIdApiForm: PutSurveySurveyIdApiForm = {
  surveyId: null,
  title: '',
  status: 1,
  startDate: dayjs().format('YYYY-MM-DD'), // 현재 날짜로 초기화
  endDate: dayjs().add(1, 'month').format('YYYY-MM-DD'), // 현재 날짜 + 1개월로 초기화
  description: '',
  questionList: [{ ...defaultSurveyQuestion }],
};
export interface PutSurveySurveyIdForm {
  surveyId: number;
  title: string;
  status: number;
  startDate: string; // 'YYYY-MM-DD' 형식
  endDate: string;
  description: string;
  questionList: SurveyQuestion[];
}

// ---------------------------------------------------------------------------

export interface PutSurveySurveyIdAnswerApiForm {
  surveyAnswerId: number | null;
  surveyId: number | null;
  surveyQuestionId: number | null;
  surveyOptionId: number | null;
  answerText: string;
  userId: number | null;
  createdAt: string; // ISO 형식 문자열 (예: '2025-05-19T12:00:00Z')
}
export const defaultPutSurveySurveyIdAnswerApiForm: PutSurveySurveyIdAnswerApiForm =
  {
    surveyAnswerId: null,
    surveyId: null,
    surveyQuestionId: null,
    surveyOptionId: null,
    answerText: '',
    userId: null,
    createdAt: dayjs().format('YYYY-MM-DDTHH:mm:ssZ'), // 현재 날짜와 시간으로 초기화
  };

export interface PutSurveySurveyIdAnswerForm {
  [key: string]: SurveyAnswerItem;
}
