// 문진표 조회 [응답]
import { GetDiaryLogApiForm, GetDiayLogForm } from './diary';

export interface GetMedicalSurveyMedicalSurveyOidForm {
  oid: number;
  studentOid: number;

  no1Question: string;
  no1Answer: string;

  no2Question: string;
  no2Answer: string;

  no3Question: string;
  no3Answer: number;

  no4Question: string;
  no4Answer: string;
  no4Options: GetMedicalSurveyMedicalSurveyOidFormItem[];
  no4OptionAnswer: number;

  no5Question: string;
  no5Answer: string;
  no5Options: GetMedicalSurveyMedicalSurveyOidFormItem[];
  no5OptionAnswer: number;

  no6Question: string;
  no6Answer: string;
  no6Options: GetMedicalSurveyMedicalSurveyOidFormItem[];
  no6OptionAnswer: number;

  state: number;
  registDt: string; // ISO 문자열
  updateDt: string; // ISO 문자열
}
export interface GetMedicalSurveyMedicalSurveyOidFormItem {
  oid: number;
  adminMedicalSurveyOid: number;
  surveyNumber: number;
  content: string;
  order: number;
}

export interface GetMedicalSurveyWaitingApiForm {
  schoolOid: number | null;
  date: string;
  state: string;
  schoolSub: string | null;
}
export const defaultGetMedicalSurveyWaitingApiForm: GetMedicalSurveyWaitingApiForm =
  {
    schoolOid: null,
    date: '',
    state: '',
    schoolSub: null,
  };

// 진료 대기자 목록 [응답]
export interface GetMedicalSurveyWaitingForm {
  oid: number;
  state: number;
  patient: GetMedicalSurveyWaitingFormPatient;
}
export interface GetMedicalSurveyWaitingFormPatient {
  schoolType: string;
  grade: string;
  classNumber: string;
  patientNumber: string;
  patientType: string;
  name: string;
  gender: string;
  tocareYn: string;
  specialYn: string;
  healthMemo: string;
  caution: string;
  department: string;
  workerType: string;
  patientOid: number;
}

// 문진표 저장 [요청]
export interface PostMedicalSurveyApiForm {
  patientType: string;
  patientOid: number | null;
  no1Answer: string;
  q1Detail1: string;
  no2Answer: string;
  no3Answer: string;
  no4Answer: string;
  no4MedicineName: string;
  no4MealTime: string;
  no5Answer: string;
  no5MedicineName: string;
  no5FoodName: string;
  no6Answer: string;
}
export const defaultPostMedicalSurveyApiForm: PostMedicalSurveyApiForm = {
  patientType: '',
  patientOid: null,
  no1Answer: '',
  q1Detail1: '',
  no2Answer: '',
  no3Answer: '5',
  no4Answer: '',
  no4MealTime: '',
  no4MedicineName: '',
  no5Answer: '',
  no5MedicineName: '',
  no5FoodName: '',
  no6Answer: '',
};
