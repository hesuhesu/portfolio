// 설문 응답 통계 조회 [응답]
export interface GetSurveyOidStatisticForm {
  surveyOid: number;
  surveyTitle: string;
  totalAnswerCount: number;
  surveyQuestionList: GetSurveyOidStatisticFormSurveyQuestionList[];
}
export interface GetSurveyOidStatisticFormSurveyQuestionList {
  surveyQuestionOid: number;
  surveyQuestionContent: string;
  surveyQuestionType: number;
  surveyAnswerList: GetSurveyOidStatisticFormSurveyQuestionListSurveyAnswerList[];
}
export interface GetSurveyOidStatisticFormSurveyQuestionListSurveyAnswerList {
  surveyQuestionOptionOid: number | null;
  surveyQuestionOptionContent: string | null;
  surveyQuestionOptionOrder: number | null;
  surveySubjectiveAnswerContent: string | null;
  answerCount: number;
}

// 설문 서식 목록 조회 [요청]
export interface GetSurveyListApiForm {
  schoolOid: number | null;
  schoolSub: string;
  size: number;
}
export const defaultGetSurveyListApiForm: GetSurveyListApiForm = {
  schoolOid: null,
  schoolSub: '',
  size: 4,
};
// 설문 서식 목록 조회 [응답]
export interface GetSurveyListForm {
  oid: number;
  schoolOid: number;
  schoolSub: string; // 예: 'K', 'E', 'M' 등 (enum 가능)
  title: string;
  content: string;
  link: string;
  registDt: string; // ISO date string
  updateDt: string; // ISO date string
  questionList: GetSurveyListFormQuestionList[];
}
export interface GetSurveyListFormQuestionList {
  oid: number;
  surveyOid: number;
  content: string;
  requireYn: string; // Y or N (enum으로 변경 가능)
  type: number; // 질문 유형 (예: 0: 객관식, 1: 주관식 등 enum 가능)
  order: number;
  registDt: string; // ISO date string
  updateDt: string; // ISO date string
  optionList: GetSurveyListFormQuestionListOptionList[];
}
export interface GetSurveyListFormQuestionListOptionList {
  oid: number;
  surveyQuestionOid: number;
  content: string;
  order: number;
  registDt: string; // ISO date string
  updateDt: string; // ISO date string
}

// 설문 서식 생성 [요청]
export interface PostSurveyApiForm {
  oid: number | null;
  schoolOid: number;
  schoolSub: string;
  title: string;
  content: string;
  link: string;
  questionList: PostSurveyApiFormQuestionList[];
}
export interface PostSurveyApiFormQuestionList {
  content: string;
  requireYn: 'Y' | 'N';
  type: string;
  order: number;
  optionList: PostSurveyApiFormQuestionListOptionList[];
}
export interface PostSurveyApiFormQuestionListOptionList {
  content: string;
  order: number;
}
export const defaultPostSurveyApiForm: PostSurveyApiForm = {
  oid: null,
  schoolOid: 0,
  schoolSub: '',
  title: '',
  content: '',
  link: '',
  questionList: [
    {
      content: '',
      requireYn: 'Y',
      type: '0',
      order: 1,
      optionList: [
        {
          content: '',
          order: 1,
        },
      ],
    },
  ],
};

// 링크(UUID) 업데이트 [요청]
export interface PatchSurveyOidLinkApiForm {
  oid: number | null;
  link: string;
  schoolOid: number | null;
}

// 링크(UUID)로 조회 [응답]
export interface GetSurveyForm {
  oid: number;
  surveyOid: number;
  content: string;
  requireYn: string; // Y or N (enum으로 변경 가능)
  type: number; // 질문 유형 (예: 0: 객관식, 1: 주관식 등 enum 가능)
  order: number;
  registDt: string; // ISO date string
  updateDt: string; // ISO date string
  questionList: GetSurveyFormQuestionListQuestionList[];
}
export interface GetSurveyFormQuestionListQuestionList {
  oid: number;
  surveyOid: number;
  content: string;
  requireYn: string;
  type: number;
  order: number;
  registDt: string;
  updateDt: string;
  optionList: GetSurveyFormQuestionListQuestionListOptionList[];
}
export interface GetSurveyFormQuestionListQuestionListOptionList {
  oid: number;
  surveyQuestionOid: number;
  content: string;
  order: number;
  registDt: string;
  updateDt: string;
}

// 설문 응답 [요청]
export interface PostSurveyOidAnswerApiForm {
  oid: number | null;
  answerList: PostSurveyOidAnswerApiFormAnswerList[];
}
export interface PostSurveyOidAnswerApiFormAnswerList {
  surveyQuestionOid: number;
  surveyQuestionOptionOid: number | null;
  surveyAnswer: string;
}
export const defaultPostSurveyOidAnswerApiForm: PostSurveyOidAnswerApiForm = {
  oid: null,
  answerList: [],
};
