export interface GetMyTreatmentApiForm {
  schoolOid: number | null;
  symptom?: string;
  symptomCategoryCodeList?: string;
}

export const defaultGetMyTreatmentApiForm: GetMyTreatmentApiForm = {
  schoolOid: null,
  symptom: '',
  symptomCategoryCodeList: '',
};

export interface PostMyTreatmentApiForm {
  schoolOid: number | null;
  diaryLogOid: number | null;
}

export const defaultPostMyTreatmentApiForm: PostMyTreatmentApiForm = {
  schoolOid: null,
  diaryLogOid: null,
};

export interface DeleteMyTreatmentApiForm {
  schoolOid: number | null;
  treatmentNumber: string[];
}

export const defaultDeleteMyTreatmentApiForm: DeleteMyTreatmentApiForm = {
  schoolOid: null,
  treatmentNumber: [],
};

export interface PostMyTreatmentTreatmentApiForm {
  schoolOid: number | null;
  treatNo: number | null;
  treatment: string;
  treatmentCode?: string;
  medicineOid?: number | null;
}

export const defaultPostMyTreatmentTreatmentApiForm: PostMyTreatmentTreatmentApiForm =
  {
    schoolOid: null,
    treatNo: null,
    treatment: '',
    treatmentCode: '',
    medicineOid: null,
  };

export interface PostMyTreatmentTreatmentForm {
  oid?: number | null;
  schoolOid: number | null;
  treatNo: number | null;
  treatment: string;
  treatmentCode?: string;
  medicineOid?: number | null;
}

export interface PostMyTreatmentSymptomApiForm {
  schoolOid: number | null;
  treatNo: number | null;
  symptomCategoryCode: string;
  symptom: string;
}

export const defaultPostMyTreatmentSymptomApiForm: PostMyTreatmentSymptomApiForm =
  {
    schoolOid: null,
    treatNo: null,
    symptomCategoryCode: '',
    symptom: '',
  };

export interface PostMyTreatmentSymptomForm {
  oid?: number | null;
  schoolOid?: number | null;
  treatNo?: number | null;
  symptomCategoryCode?: string;
  symptom?: string;
}

export interface PostMyTreatmentPageApiForm {
  schoolOid: number | null;
  list: PostMyTreatmentPageApiFormList[];
}

export const defaultPostMyTreatmentPageApiForm: PostMyTreatmentPageApiForm = {
  schoolOid: null,
  list: [],
};

export interface GetMyTreatmentExcelApiForm {
  schoolOid: number | null;
  symptom?: string;
  symptomCategoryCodeList?: string;
}

export const defaultGetMyTreatmentExcelApiForm: GetMyTreatmentExcelApiForm = {
  schoolOid: null,
  symptom: '',
  symptomCategoryCodeList: '',
};

export interface DeleteMyTreatmentOidApiForm {
  oid: string | number;

  schoolOid: number | null;
  treatmentNumber: number | null;
  symptomCategoryCode?: string;
}

export const defaultDeleteMyTreatmentOidApiForm: DeleteMyTreatmentOidApiForm = {
  oid: '',
  schoolOid: null,
  treatmentNumber: null,
  symptomCategoryCode: '',
};

export interface PostMyTreatmentPageApiFormListSymptomList {
  name?: string;
  oid?: number | null;
  symptomBaseOid?: number | null;
  symptomOid?: number | null;
}

export interface PostMyTreatmentPageApiFormListTreatmentList {
  treatment: string;
  treatmentCode?: string;
  medicineOid?: number | null;
}

export interface PostMyTreatmentPageApiFormList {
  symptomCategoryCode: string[];
  treatNo?: string;
  symptomList: PostMyTreatmentPageApiFormListSymptomList[];
  treatmentList: PostMyTreatmentPageApiFormListTreatmentList[];
}
