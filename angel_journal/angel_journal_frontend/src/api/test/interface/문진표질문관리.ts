export interface PatchAdminMedicalSurveyOidApiForm {
  oid: string | number;

  schoolOid: number | null;
  usingDetail: PatchAdminMedicalSurveyOidApiFormUsingDetail;
  no1UseYn: string;
  no2UseYn: string;
  no3UseYn: string;
  no4UseYn: string;
  no5UseYn: string;
  no6UseYn: string;
}

export const defaultPatchAdminMedicalSurveyOidApiForm: PatchAdminMedicalSurveyOidApiForm =
  {
    oid: '',
    schoolOid: null,
    usingDetail: {},
    no1UseYn: '',
    no2UseYn: '',
    no3UseYn: '',
    no4UseYn: '',
    no5UseYn: '',
    no6UseYn: '',
  };

export interface PatchAdminMedicalSurveyOidForm {
  oid?: number | null;
  usingDetail?: PatchAdminMedicalSurveyOidFormUsingDetail;
  registDt?: string;
  updateDt?: string;
  schoolOid?: number | null;
  no1UseYn?: string;
  no2UseYn?: string;
  no3UseYn?: string;
  no4UseYn?: string;
  no5UseYn?: string;
  no6UseYn?: string;
}

export interface GetAdminMedicalSurveyApiForm {
  schoolOid: number | null;
}

export const defaultGetAdminMedicalSurveyApiForm: GetAdminMedicalSurveyApiForm =
  {
    schoolOid: null,
  };

export interface GetAdminMedicalSurveyForm {
  oid?: number | null;
  usingDetail?: GetAdminMedicalSurveyFormUsingDetail;
  registDt?: string;
  updateDt?: string;
  schoolOid?: number | null;
  no1UseYn?: string;
  no2UseYn?: string;
  no3UseYn?: string;
  no4UseYn?: string;
  no5UseYn?: string;
  no6UseYn?: string;
}

export interface PatchAdminMedicalSurveyOidApiFormUsingDetail {}

export interface PatchAdminMedicalSurveyOidFormUsingDetail {}

export interface GetAdminMedicalSurveyFormUsingDetail {}
