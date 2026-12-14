// 처치 기록 저장 [요청]
export interface PostTreatmentLogApiForm {
  diaryLogOid: number;
  treatmentInfoList: PostTreatmentLogApiFormTreatmentInfoList[];
}
export interface PostTreatmentLogApiFormTreatmentInfoList {
  medicineOid: number | null;
  treatmentCode: string;
  treatment: string;
  treatmentDetail: PostTreatmentLogApiFormTreatmentInfoListTreatmentDetail | null;
}
export interface PostTreatmentLogApiFormTreatmentInfoListTreatmentDetail {
  healthGuide: string | null;
  bedRestStartTime: string | null;
  bedRestEndTime: string | null;
  painScale: number | null;
  bpShrink: string | null;
  bpRelax: string | null;
  breath: string | null;
  tTemperature: string | null;
  pPressure: string | null;
}

// ✅ 먼저 detail 객체 선언
export const defaultPostTreatmentLogApiFormTreatmentInfoListTreatmentDetail: PostTreatmentLogApiFormTreatmentInfoListTreatmentDetail =
  {
    healthGuide: null,
    bedRestStartTime: null,
    bedRestEndTime: null,
    painScale: null,
    bpShrink: null,
    bpRelax: null,
    breath: null,
    tTemperature: null,
    pPressure: null,
  };

// ✅ 그 다음 상위 객체 선언
export const defaultPostTreatmentLogApiFormTreatmentInfoList: PostTreatmentLogApiFormTreatmentInfoList =
  {
    medicineOid: null,
    treatmentCode: '',
    treatment: '',
    treatmentDetail: {
      ...defaultPostTreatmentLogApiFormTreatmentInfoListTreatmentDetail,
    },
  };

export const defaultPostTreatmentLogApiForm: PostTreatmentLogApiForm = {
  diaryLogOid: 0,
  treatmentInfoList: [],
};
