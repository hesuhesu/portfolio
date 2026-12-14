// 문진표 질문관리 조회 by school_oid [응답]
export interface GetAdminMedicalSurveyForm {
  oid: number | null;
  schoolOid: number | null;
  usingDetail: GetAdminMedicalSurveyFormUsingDetail;
  no1UseYn: 'Y' | 'N';
  no2UseYn: 'Y' | 'N';
  no3UseYn: 'Y' | 'N';
  no4UseYn: 'Y' | 'N';
  no5UseYn: 'Y' | 'N';
  no6UseYn: 'Y' | 'N';
}
export type GetAdminMedicalSurveyFormUsingDetail = Record<
  string,
  { [key: number]: 'Y' | 'N' }[]
>;

// 문진표 질문관리 수정 [요청]
export interface PatchAdminMedicalSurveyApiOidForm {
  oid: number | null;
  schoolOid: number | null;
  usingDetail: PatchAdminMedicalSurveyApiOidFormUsingDetail;
  no1UseYn: 'Y' | 'N';
  no2UseYn: 'Y' | 'N';
  no3UseYn: 'Y' | 'N';
  no4UseYn: 'Y' | 'N';
  no5UseYn: 'Y' | 'N';
  no6UseYn: 'Y' | 'N';
}
export type PatchAdminMedicalSurveyApiOidFormUsingDetail = Record<
  string,
  { [key: number]: 'Y' | 'N' }[]
>;
export const defaultPatchAdminMedicalSurveyApiOidForm: PatchAdminMedicalSurveyApiOidForm =
  {
    oid: null,
    schoolOid: null,
    usingDetail: {},
    no1UseYn: 'Y',
    no2UseYn: 'Y',
    no3UseYn: 'Y',
    no4UseYn: 'Y',
    no5UseYn: 'Y',
    no6UseYn: 'Y',
  };

// 문진표 질문관리 생성 [요청]
export interface PostAdminMedicalSurveyApiForm {
  grade1UseYn: number;
  grade2UseYn: number;
  grade3UseYn: number;
  grade4UseYn: number;
  grade5UseYn: number;
  grade6UseYn: number;
  no4Type: number;
  no4Question: string;
  no4Options: PostAdminMedicalSurveyApiFormItem[];
  no4UseYn: number;
  no5Type: number;
  no5Question: string;
  no5Options: PostAdminMedicalSurveyApiFormItem[];
  no5UseYn: number;
  no6Type: number;
  no6Question: string;
  no6Options: PostAdminMedicalSurveyApiFormItem[];
  no6UseYn: number;
  schoolOid: number;
}
export interface PostAdminMedicalSurveyApiFormItem {
  surveyNumber: number;
  order: number;
  content: string;
}
export const defaultPostAdminMedicalSurveyApiForm: PostAdminMedicalSurveyApiForm =
  {
    grade1UseYn: 1,
    grade2UseYn: 1,
    grade3UseYn: 1,
    grade4UseYn: 1,
    grade5UseYn: 1,
    grade6UseYn: 1,
    no4Type: 0,
    no4Question: '',
    no4Options: [{ surveyNumber: 0, order: 0, content: '' }],
    no4UseYn: 1,
    no5Type: 0,
    no5Question: '',
    no5Options: [{ surveyNumber: 0, order: 0, content: '' }],
    no5UseYn: 1,
    no6Type: 0,
    no6Question: '',
    no6Options: [{ surveyNumber: 0, order: 0, content: '' }],
    no6UseYn: 1,
    schoolOid: 0,
  };
