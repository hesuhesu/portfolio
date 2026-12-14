// 나의 처방(맞춤 처방) 목록 조회 [요청]
export interface GetMyTreatmentApiForm {
  schoolOid: number | null;
  symptom: string;
  symptomCategoryCodeList: string;
}
export const defaultGetMyTreatmentApiForm: GetMyTreatmentApiForm = {
  schoolOid: null,
  symptom: '',
  symptomCategoryCodeList: '',
};

// 나의 처방(맞춤 처방) 목록 조회 [응답]
export interface GetMyTreatmentForm {
  treatmentNumber: number;
  schoolOid: number;
  symptomCategory: string[];
  symptomCategoryCode: string[];
  symptomList: string[];
  treatmentList: GetMyTreatmentFormTreatmentList[];
  mid: number; // ✅ 행 고유 번호
  selectSymptom: string;
  selectSymptomCategoryCode: string;
  isAllFilter: boolean;
}
export interface GetMyTreatmentFormTreatmentList {
  treatment: string;
  medicineOid: number | null;
}

// 나의 처방(맞춤 처빙) 목록 엑셀 다운 [요청]
export interface GetMyTreatmentExcelApiForm {
  schoolOid: number | null;
  symptom: string;
  symptomCategoryCodeList: string[];
}

// 나의 처방(맞춤 처방) 저장 - 메인페이지 [요청]
export interface PostMyTreatmentApiForm {
  schoolOid: number | null;
  // info: PostMyTreatmentApiFormInfo[];
  diaryLogOid: number | null;
}
export interface PostMyTreatmentApiFormInfo {
  symptomCodeList: string[];
  symptomOidList: number[];
  symptomBaseOidList: number[];
  treatmentList: PostMyTreatmentApiFormInfoTreatmentList[];
}
export interface PostMyTreatmentApiFormInfoTreatmentList {
  treatmentCode: string;
  medicineOid: number | null;
  treatment: string;
}
export const defaultPostMyTreatmentApiForm: PostMyTreatmentApiForm = {
  schoolOid: null,
  // info: [],
  diaryLogOid: null,
};

// 나의 처방(맞춤 처방) 저장 - 맞춤 처방 페이지 [요청]
export interface PostMyTreatmentPageApiForm {
  schoolOid: number | null;
  list: PostMyTreatmentPageApiFormList[];
}
export interface PostMyTreatmentPageApiFormList {
  symptomCategoryCode: string[];
  symptomList: string[];
  treatmentList: string[];
}
