export interface GetMainUserApiForm {
  name: string;
  schoolOid: string;
  year: string;
  schoolSub?: string;
}

export const defaultGetMainUserApiForm: GetMainUserApiForm = {
  name: '',
  schoolOid: '',
  year: '',
  schoolSub: '',
};

export interface GetMainAllApiForm {
  schoolOid: string;
  schoolSub?: string;
  diaryOid: string;
  date: string;
}

export const defaultGetMainAllApiForm: GetMainAllApiForm = {
  schoolOid: '',
  schoolSub: '',
  diaryOid: '',
  date: '',
};

export interface GetMainAllForm {
  mainBanner?: GetMainAllFormMainBanner;
  dugQnaList?: GetMainAllFormDugQnaList[];
  planFormList?: GetMainAllFormPlanFormList[];
  qnaList?: GetMainAllFormQnaList[];
  treatmentWaitingList?: GetMainAllFormTreatmentWaitingList[];
  schoolInfo?: GetMainAllFormSchoolInfo;
  diaryInfo?: GetMainAllFormDiaryInfo;
  dailyReport?: GetMainAllFormDailyReport[];
  noticeList?: any[];
  surveyList?: GetMainAllFormSurveyList[];
}

export interface GetMainAllFormMainBanner {
  count?: number | null;
  bigBannerFile?: string;
  bigBannerFileName?: string;
  bigBannerUrl?: string;
  smallBanner1File?: string;
  smallBanner1FileName?: string;
  smallBanner1Url?: string;
  smallBanner2File?: string;
  smallBanner2FileName?: string;
  smallBanner2Url?: string;
}

export interface GetMainAllFormDugQnaList {
  oid?: number | null;
  title?: string;
  createDt?: string;
  url?: string;
}

export interface GetMainAllFormPlanFormList {
  oid?: number | null;
  title?: string;
  createDt?: string;
  url?: string;
}

export interface GetMainAllFormQnaList {
  oid?: number | null;
  title?: string;
  registDt?: string;
}

export interface GetMainAllFormTreatmentWaitingListPatient {
  patientOid?: number | null;
  patientType?: string;
  schoolType?: string;
  grade?: string;
  classNumber?: string;
  patientNumber?: string;
  name?: string;
  gender?: string;
  tocareYn?: string;
  specialYn?: string;
  healthMemo?: string;
  caution?: string;
  workerType?: string;
  department?: string;
}

export interface GetMainAllFormTreatmentWaitingList {
  oid?: number | null;
  state?: number | null;
  patient?: GetMainAllFormTreatmentWaitingListPatient;
}

export interface GetMainAllFormSchoolInfo {
  oid?: number | null;
  schoolName?: string;
  type?: string;
  schoolSub?: string;
  mySchoolSubList?: string[];
  businessNum?: string;
  zip?: string;
  addr1?: string;
  addr2?: string;
  memo1Name?: string;
  memo2Name?: string;
  memo3Name?: string;
  memo4Name?: string;
  region01?: string;
  region02?: string;
  paidYn?: string;
  caution?: string;
  roomTel?: string;
  adminYn?: string;
  approvedYn?: string;
}

export interface GetMainAllFormDiaryInfo {
  date?: string;
  memberOid?: number | null;
  memo1?: string;
  memo2?: string;
  memo3?: string;
  memo4?: string;
  diaryOid?: number | null;
  schoolOid?: number | null;
  schoolSub?: string;
  weather?: string;
  memo1Name?: string;
  memo2Name?: string;
  memo3Name?: string;
  memo4Name?: string;
}

export interface GetMainAllFormDailyReport {
  scName?: string;
  totalCount?: number | null;
}

export interface GetMainAllFormSurveyListQuestionListOptionList {
  oid?: number | null;
  surveyQuestionOid?: number | null;
  content?: string;
  order?: number | null;
  registDt?: string;
  updateDt?: string;
}

export interface GetMainAllFormSurveyListQuestionList {
  oid?: number | null;
  surveyOid?: number | null;
  content?: string;
  requireYn?: string;
  type?: number | null;
  order?: number | null;
  registDt?: string;
  updateDt?: string;
  optionList?: GetMainAllFormSurveyListQuestionListOptionList[];
}

export interface GetMainAllFormSurveyList {
  oid?: number | null;
  schoolOid?: number | null;
  schoolSub?: string;
  title?: string;
  link?: string;
  content?: string;
  registDt?: string;
  updateDt?: string;
  questionList?: GetMainAllFormSurveyListQuestionList[];
}
