export interface PostSurveyOidAnswerApiForm {
  oid: string | number;

  answerList: PostSurveyOidAnswerApiFormAnswerList[];
}

export const defaultPostSurveyOidAnswerApiForm: PostSurveyOidAnswerApiForm = {
  oid: '',
  answerList: [],
};

export interface GetSurveyApiForm {
  link: string;
}

export const defaultGetSurveyApiForm: GetSurveyApiForm = {
  link: '',
};

export interface GetSurveyForm {
  oid?: number | null;
  schoolOid?: number | null;
  schoolSub?: string;
  title?: string;
  link?: string;
  content?: string;
  registDt?: string;
  updateDt?: string;
  questionList?: GetSurveyFormQuestionList[];
}

export interface GetSurveyOidApiForm {
  oid: string | number;
}

export const defaultGetSurveyOidApiForm: GetSurveyOidApiForm = {
  oid: '',
};

export interface GetSurveyOidForm {
  oid?: number | null;
  schoolOid?: number | null;
  schoolSub?: string;
  title?: string;
  link?: string;
  content?: string;
  registDt?: string;
  updateDt?: string;
  questionList?: GetSurveyOidFormQuestionList[];
}

export interface GetSurveyListApiForm {
  schoolOid: string;
  schoolSub?: string;
  size?: string;
}

export const defaultGetSurveyListApiForm: GetSurveyListApiForm = {
  schoolOid: '',
  schoolSub: '',
  size: '',
};

export interface PostSurveyOidAnswerApiFormAnswerList {
  surveyQuestionOid: number | null;
  surveyQuestionOptionOid?: number | null;
  surveyAnswer?: string;
}

export interface GetSurveyFormQuestionListOptionList {
  oid?: number | null;
  surveyQuestionOid?: number | null;
  content?: string;
  order?: number | null;
  registDt?: string;
  updateDt?: string;
}

export interface GetSurveyFormQuestionList {
  oid?: number | null;
  surveyOid?: number | null;
  content?: string;
  requireYn?: string;
  type?: number | null;
  order?: number | null;
  registDt?: string;
  updateDt?: string;
  optionList?: GetSurveyFormQuestionListOptionList[];
}

export interface GetSurveyOidFormQuestionListOptionList {
  oid?: number | null;
  surveyQuestionOid?: number | null;
  content?: string;
  order?: number | null;
  registDt?: string;
  updateDt?: string;
}

export interface GetSurveyOidFormQuestionList {
  oid?: number | null;
  surveyOid?: number | null;
  content?: string;
  requireYn?: string;
  type?: number | null;
  order?: number | null;
  registDt?: string;
  updateDt?: string;
  optionList?: GetSurveyOidFormQuestionListOptionList[];
}
