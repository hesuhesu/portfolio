
export interface PostTreatmentLogApiForm {




  diaryLogOid: number | null;
  treatmentInfoList?: PostTreatmentLogApiFormTreatmentInfoList[];
}

export const defaultPostTreatmentLogApiForm: PostTreatmentLogApiForm = {
diaryLogOid: null,
treatmentInfoList: []
}

export interface PostTreatmentLogForm {
  diaryLogOid?: number | null;
  treatmentInfoList?: PostTreatmentLogFormTreatmentInfoList[];
}

export interface PatchTreatmentLogOidContentApiForm {
  oid: string | number;



  treatment: string;
}

export const defaultPatchTreatmentLogOidContentApiForm: PatchTreatmentLogOidContentApiForm = {
  oid: '',
treatment: ''
}

export interface PatchTreatmentLogOidContentForm {
  treatmentLogOid?: number | null;
  medicineOid?: string;
  treatmentCode?: string;
  treatment?: string;
  treatmentDetail?: PatchTreatmentLogOidContentFormTreatmentDetail;
  treatmentHandwritingYn?: string;
}

export interface DeleteTreatmentLogTreatmentLogOidApiForm {
  treatmentLogOid: string | number;

  schoolOid: number | null;


}

export const defaultDeleteTreatmentLogTreatmentLogOidApiForm: DeleteTreatmentLogTreatmentLogOidApiForm = {
  treatmentLogOid: '',
  schoolOid: null
}


export interface PostTreatmentLogApiFormTreatmentInfoListTreatmentDetail {
  healthGuide?: string;
  bedRestStartTime?: string;
  bedRestEndTime?: string;
  painScale?: number | null;
  bpShrink?: string;
  bpRelax?: string;
  breath?: string;
  ttemperature?: string;
  ppressure?: string;
  tTemperature?: string;
  pPressure?: string;
}


export interface PostTreatmentLogApiFormTreatmentInfoList {
  medicineOid?: string;
  treatmentCode?: string;
  treatment: string;
  treatmentDetail?: PostTreatmentLogApiFormTreatmentInfoListTreatmentDetail;
  handwritingYn: string;
}


export interface PostTreatmentLogFormTreatmentInfoListTreatmentDetail {
  healthGuide?: string;
  bedRestStartTime?: string;
  bedRestEndTime?: string;
  painScale?: number | null;
  bpShrink?: string;
  bpRelax?: string;
  breath?: string;
  ttemperature?: string;
  ppressure?: string;
  tTemperature?: string;
  pPressure?: string;
}


export interface PostTreatmentLogFormTreatmentInfoList {
  treatmentLogOid?: number | null;
  medicineOid?: string;
  treatmentCode?: string;
  treatment?: string;
  treatmentDetail?: PostTreatmentLogFormTreatmentInfoListTreatmentDetail;
  treatmentHandwritingYn?: string;
}


export interface PatchTreatmentLogOidContentFormTreatmentDetail {
  healthGuide?: string;
  bedRestStartTime?: string;
  bedRestEndTime?: string;
  painScale?: number | null;
  bpShrink?: string;
  bpRelax?: string;
  breath?: string;
  ttemperature?: string;
  ppressure?: string;
  tTemperature?: string;
  pPressure?: string;
}
