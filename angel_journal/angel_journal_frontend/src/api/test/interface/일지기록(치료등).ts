
export interface GetDiaryLogApiForm {


  diaryOid: string;
  schoolSub?: string;
  orderby?: string;
  diaryLogOid?: string;


}

export const defaultGetDiaryLogApiForm: GetDiaryLogApiForm = {
  diaryOid: '',
  schoolSub: '',
  orderby: '',
  diaryLogOid: ''
}

export interface PostDiaryLogApiForm {




  memberOid: number | null;
  diaryLogOid?: number | null;
  schoolOid: number | null;
  diaryOid: number | null;
  flag: string;
  entryTime?: string;
  exitTime?: string;
  patientOid: number | null;
  treater: string;
  type?: string;
  medicalSurveyOid?: number | null;
}

export const defaultPostDiaryLogApiForm: PostDiaryLogApiForm = {
memberOid: null,
diaryLogOid: null,
schoolOid: null,
diaryOid: null,
flag: '',
entryTime: '',
exitTime: '',
patientOid: null,
treater: '',
type: '',
medicalSurveyOid: null
}

export interface PostDiaryLogForm {
  year?: string;
  diaryOid?: number | null;
  diarylogOid?: number | null;
  flag?: string;
  patientOid?: number | null;
  entryTime?: string;
  exitTime?: string;
  treater?: string;
  dbMode?: string;
  healthMemo?: string;
  caution?: string;
}

export interface PatchDiaryLogApiForm {




  list: number | null[];
}

export const defaultPatchDiaryLogApiForm: PatchDiaryLogApiForm = {
list: []
}

export interface PostDiaryLogTransferApiForm {


  schoolOid: number | null;
  schoolSub: string;
  type: string;
  gyutaeCount?: string;
  hasSmileTime?: string;

  file: File | null;
}

export const defaultPostDiaryLogTransferApiForm: PostDiaryLogTransferApiForm = {
  schoolOid: null,
  schoolSub: '',
  type: '',
  gyutaeCount: '',
  hasSmileTime: '',
file: null
}

export interface PostDiaryLogRollbackApiForm {




  memberOid: number | null;
  schoolOid: number | null;
  diaryOid: number | null;
}

export const defaultPostDiaryLogRollbackApiForm: PostDiaryLogRollbackApiForm = {
memberOid: null,
schoolOid: null,
diaryOid: null
}

export interface PostDiaryLogMoveApiForm {




  schoolOid: number | null;
  diaryOid: number | null;
  memberOid: number | null;
  type: string;
  startDate: string;
  endDate: string;
  diaryLogOidList?: number | null[];
}

export const defaultPostDiaryLogMoveApiForm: PostDiaryLogMoveApiForm = {
schoolOid: null,
diaryOid: null,
memberOid: null,
type: '',
startDate: '',
endDate: '',
diaryLogOidList: []
}

export interface PostDiaryLogHistoryCopyApiForm {




  sourceDiaryLogOid: number | null;
  targetDiaryLogOid: number | null;
}

export const defaultPostDiaryLogHistoryCopyApiForm: PostDiaryLogHistoryCopyApiForm = {
sourceDiaryLogOid: null,
targetDiaryLogOid: null
}

export interface PostDiaryLogHistoryCopyForm {
  oid?: number | null;
  diaryOid?: number | null;
  flag?: string;
  patientOid?: number | null;
  treater?: string;
  registDt?: string;
  updateDt?: string;
  registMemoid?: number | null;
  updateMemoid?: number | null;
  dbsts?: string;
  exitTime?: string;
  schoolSub?: string;
  ltime?: string;
}

export interface GetDiaryLogStatusApiForm {


  schoolOid: string;
  hasStudent: string;
  hasWorker: string;
  hasToCare: string;
  hasSpecial: string;
  schoolSub?: string;
  grade?: string;
  className?: string;
  startDate?: string;
  endDate?: string;
  symptom?: string;
  treatment?: string;
  name?: string;


}

export const defaultGetDiaryLogStatusApiForm: GetDiaryLogStatusApiForm = {
  schoolOid: '',
  hasStudent: '',
  hasWorker: '',
  hasToCare: '',
  hasSpecial: '',
  schoolSub: '',
  grade: '',
  className: '',
  startDate: '',
  endDate: '',
  symptom: '',
  treatment: '',
  name: ''
}

export interface GetDiaryLogStatusExcelApiForm {


  schoolOid: string;
  hasStudent: string;
  hasWorker: string;
  hasToCare: string;
  hasSpecial: string;
  schoolSub?: string;
  grade?: string;
  className?: string;
  startDate?: string;
  endDate?: string;
  symptom?: string;
  treatment?: string;
  name?: string;


}

export const defaultGetDiaryLogStatusExcelApiForm: GetDiaryLogStatusExcelApiForm = {
  schoolOid: '',
  hasStudent: '',
  hasWorker: '',
  hasToCare: '',
  hasSpecial: '',
  schoolSub: '',
  grade: '',
  className: '',
  startDate: '',
  endDate: '',
  symptom: '',
  treatment: '',
  name: ''
}

export interface GetDiaryLogHistoryApiForm {


  patientOid: string;
  target: string;
  schoolOid: number | null;
  startDate?: string;
  endDate?: string;
  limit?: string;
  pageNo?: string;


}

export const defaultGetDiaryLogHistoryApiForm: GetDiaryLogHistoryApiForm = {
  patientOid: '',
  target: '',
  schoolOid: null,
  startDate: '',
  endDate: '',
  limit: '',
  pageNo: ''
}

export interface GetDiaryLogHistoryForm {
  flag?: string;
  patientOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  gender?: string;
  tocareYn?: string;
  specialYn?: string;
  healthMemo?: string;
  caution?: string;
  myTreatmentYn?: string;
  no?: string;
  treatmentHistory?: GetDiaryLogHistoryFormTreatmentHistory[];
}

export interface GetDiaryLogHistoryOrderNoApiForm {


  diaryOid: number | null;
  diaryLogOid: number | null;


}

export const defaultGetDiaryLogHistoryOrderNoApiForm: GetDiaryLogHistoryOrderNoApiForm = {
  diaryOid: null,
  diaryLogOid: null
}

export interface GetDiaryLogHistoryExcelApiForm {


  patientOid: string;
  target: string;
  schoolOid: number | null;
  startDate?: string;
  endDate?: string;
  limit?: string;
  pageNo?: string;


}

export const defaultGetDiaryLogHistoryExcelApiForm: GetDiaryLogHistoryExcelApiForm = {
  patientOid: '',
  target: '',
  schoolOid: null,
  startDate: '',
  endDate: '',
  limit: '',
  pageNo: ''
}

export interface GetDiaryLogExcelApiForm {


  schoolOid: string;
  schoolSub?: string;
  startDate: string;
  endDate: string;
  treaterYn: string;
  workerYn: string;
  customYn: string;
  entryTimeYn: string;
  printCount?: string;
  approvalCount: string;
  approvalFirst?: string;
  approvalSecond?: string;
  approvalThird?: string;


}

export const defaultGetDiaryLogExcelApiForm: GetDiaryLogExcelApiForm = {
  schoolOid: '',
  schoolSub: '',
  startDate: '',
  endDate: '',
  treaterYn: '',
  workerYn: '',
  customYn: '',
  entryTimeYn: '',
  printCount: '',
  approvalCount: '',
  approvalFirst: '',
  approvalSecond: '',
  approvalThird: ''
}


export interface GetDiaryLogHistoryFormTreatmentHistorySymptomList {
  symptomCommcodeOid?: number | null;
  symptomLogOid?: number | null;
  code?: string;
  name?: string;
  symptomOid?: number | null;
  symptomBaseOid?: number | null;
  symptomHandwritingYn?: string;
}


export interface GetDiaryLogHistoryFormTreatmentHistoryTreatmentListTreatmentDetail {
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


export interface GetDiaryLogHistoryFormTreatmentHistoryTreatmentList {
  treatmentLogOid?: number | null;
  medicineOid?: string;
  treatmentCode?: string;
  treatment?: string;
  treatmentDetail?: GetDiaryLogHistoryFormTreatmentHistoryTreatmentListTreatmentDetail;
  treatmentHandwritingYn?: string;
}


export interface GetDiaryLogHistoryFormTreatmentHistoryImageList {
  oid?: number | null;
  diaryLogOid?: number | null;
  name?: string;
  originName?: string;
  path?: string;
  registDt?: string;
  updateDt?: string;
  type?: string;
}


export interface GetDiaryLogHistoryFormTreatmentHistoryHealthRoomPass {
  oid?: number | null;
  diaryLogOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  usingMonth?: string;
  usingDay?: string;
  usingStartTime?: string;
  usingEndTime?: string;
  teacherName?: string;
  registDt?: string;
  updateDt?: string;
  signFileOid?: number | null;
  signFileType?: string;
}


export interface GetDiaryLogHistoryFormTreatmentHistoryHealthManagementMethod {
  oid?: number | null;
  diaryLogOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  method?: string;
  teacherName?: string;
  registDt?: string;
  updateDt?: string;
  signFileOid?: number | null;
  signFileType?: string;
}


export interface GetDiaryLogHistoryFormTreatmentHistory {
  oid?: number | null;
  diaryOid?: number | null;
  exitTime?: string;
  treater?: string;
  registDt?: string;
  date?: string;
  healthMemo?: string;
  caution?: string;
  tocareYn?: string;
  specialYn?: string;
  grade?: string;
  className?: string;
  symptomList?: GetDiaryLogHistoryFormTreatmentHistorySymptomList[];
  symptoms?: string;
  treatmentList?: GetDiaryLogHistoryFormTreatmentHistoryTreatmentList[];
  treatments?: string;
  imageList?: GetDiaryLogHistoryFormTreatmentHistoryImageList[];
  healthRoomPass?: GetDiaryLogHistoryFormTreatmentHistoryHealthRoomPass;
  healthManagementMethod?: GetDiaryLogHistoryFormTreatmentHistoryHealthManagementMethod;
  orderNo?: number | null;
  myTreatmentYn?: string;
  ltime?: string;
}
