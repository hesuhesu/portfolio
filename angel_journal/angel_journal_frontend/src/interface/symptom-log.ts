// 증상 기록 저장 [요청]
export interface PostSymptomLogApiForm {
  schoolOid: number | null;
  diaryLogOid: number | null;
  symptomList: PostSymptomLogApiFormSymptomList[];
}
export interface PostSymptomLogApiFormSymptomList {
  oid: number | null;
  code: string;
  name: string;
  symptomBaseOid: number | null;
}
export const defaultPostSymptomLogApiForm: PostSymptomLogApiForm = {
  schoolOid: null,
  diaryLogOid: null,
  symptomList: [],
};

// 특정 학교, 증상계통에 속한 증상 목록 조회 [응답]
export interface GetSymptomForm {
  commcodeOid: number;
  oid: number;
  schoolOid: number;
  symptomCategoryCode: string;
  symptom: string;
  orderNum: number;
}

// 병명목록 전체 조회 [응답]
export interface GetSymptomAllForm {
  symptomCategory: string;
  symptomCategoryCode: string;
  schoolOid: number;
  list: GetSymptomAllFormList[];
}
export interface GetSymptomAllFormList {
  oid: number | null;
  orderNum: number;
  symptom: string;
}

// 병명 정보 생성/수정 [요청]
export interface PostSymptomApiForm {
  schoolOid: number | null;
  symptomCategoryCode: string;
  list: PostSymptomApiFormList[];
}
export interface PostSymptomApiFormList {
  oid: number | null;
  orderNum: number;
  symptom: string;
}
export const defaultPostSymptomApiForm: PostSymptomApiForm = {
  schoolOid: null,
  symptomCategoryCode: '',
  list: [],
};
