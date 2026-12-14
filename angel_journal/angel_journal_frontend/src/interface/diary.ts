import dayjs from 'dayjs';

// 처치 및 처방 목록 조회 [요청]
export interface GetDiaryLogApiForm {
  diaryOid: number | null;
  schoolSub: string;
  orderby: string;
  diaryLogOid: number | null;
}

export const defaultGetDiaryLogApiForm: GetDiaryLogApiForm = {
  diaryOid: null,
  schoolSub: '',
  orderby: '1', // 입실시간 기준으로 기본 세팅
  diaryLogOid: null,
};

// 처치 및 처방 목록 조회 [응답]
export interface GetDiayLogForm {
  oid: number;
  diaryOid: number;
  patientOid: number;
  flag: string;
  exitTime: string; // ISO Date string
  treater: string;
  grade: string;
  className: string;
  name: string;
  gender: string;
  tocareYn: string;
  specialYn: string;
  symptomList: GetDiayLogFormSymptomListForm[];
  treatmentList: GetDiayLogFormTreatmentListForm[];
  imageList: GetDiayLogFormImageList[];
  ltime: string; // ISO Date string
}

export interface GetDiayLogFormSymptomListForm {
  symptomCommcodeOid: number;
  symptomLogOid: number;
  symptomOid: number;
  symptomBaseOid: number;
  symptomHandwritingYn: string;
  code: string;
  name: string;
}

export interface GetDiayLogFormTreatmentListForm {
  treatmentLogOid: number;
  medicineOid: number | null;
  treatmentCode: string;
  treatment: string;
  treatmentDetail: GetDiayLogFormTreatmentListFormTreatmentDetail | null;
  treatmentHandwritingYn: string;
}

export interface GetDiayLogFormTreatmentListFormTreatmentDetail {
  healthGuide: string | null;
  bedRestStartTime: string | null;
  bedRestEndTime: string | null;
  painScale: number | null;
  bpShrink: string | null;
  bpRelax: string | null;
  breath: string | null;
  tTemperature: string | null; // 숫자처럼 보이지만 "36.5" 형태로 문자열이므로 string
  pPressure: string | null;
}

export interface GetDiayLogFormImageList {
  oid: number | null;
  parentDomainOid: number | null;
  name: string;
  originName: string;
  path: string;
  registDt: string;
  updateDt: string;
  type: string;
  file: string;
}

// 과거 치료 기록 조회 [요청]
export interface GetDiaryLogHistoryApiForm {
  patientOid: number | null;
  year: number;
  target: string;
  limit: number;
  pageNo: number;
  isFrequency?: boolean;
  startDate?: String;
  endDate?: String;
  schoolOid: string | null;
}

export const defaultGetDiaryLogHistoryApiForm: GetDiaryLogHistoryApiForm = {
  patientOid: null,
  schoolOid: null,
  year: dayjs().year(),
  target: '',
  limit: 500,
  pageNo: 1,
};

// 과거 치료 기록 조회 [응답]
export interface GetDiaryLogHistoryForm {
  patientOid: number;
  name: string;
  gender: 'M' | 'F'; // 남/여로 고정
  grade?: string; // "1", "2" 등 학년
  className?: string; // 반 이름 또는 번호
  flag: string; // "S" 등 플래그 값
  specialYn: 'Y' | 'N'; // 특수교육 여부
  tocareYn: 'Y' | 'N'; // 돌봄 여부
  treatmentHistory: GetDiaryLogHistorytreatmentHistory[];
  healthMemo: string; // 건강 관련 메모
  healthRoomPass: GetDiaryLogHistoryFormHealthRoomPass; // 보건실 이용 허가 정보
  no: string | null;
}

export interface GetDiaryLogHistorytreatmentHistory {
  oid: number;
  diaryOid: number;
  date: string;
  exitTime: string;
  treater: string;
  registDt: string;
  orderNo: number;
  symptomList: GetDiaryLogHistorytreatmentHistorySymptomList[];
  treatmentList: GetDiaryLogHistorytreatmentHistoryTreatmentList[];
  ltime: string;
  imageList: GetDiaryLogHistorytreatmentHistoryImageList[];
  healthManagementMethod: GetDiaryLogHistoryFormHealthManagementMethod; // 맞춤 처방
  healthRoomPass: GetDiaryLogHistoryFormHealthRoomPass; // 보건실 이용 허가
  symptoms: string | null;
  treatments: string | null;
  myTreatmentYn: string; // 'Y' | 'N'
}

export interface GetDiaryLogHistorytreatmentHistorySymptomList {
  symptomCommcodeOid: number;
  symptomLogOid: number;
  symptomOid: number;
  symptomBaseOid: number;
  code: string;
  name: string;
}

export interface GetDiaryLogHistoryFormHealthRoomPass {
  oid: 0;
  diaryLogOid: 0;
  grade: string;
  className: string;
  name: string;
  symptom: string;
  treatment: string;
  usingMonth: string;
  usingDay: string;
  usingStartTime: string;
  usingEndTime: string;
  teacherName: string;
  registDt: string;
  updateDt: string;
  signFileOid: number;
  signFileType: string;
}

export interface GetDiaryLogHistoryFormHealthManagementMethod {
  oid: number;
  diaryLogOid: number;
  grade: string;
  className: string;
  name: string;
  symptom: string;
  treatment: string;
  method: string;
  teacherName: string;
  registDt: string;
  updateDt: string;
  signFileOid: number;
  signFileType: string;
}

export interface GetDiaryLogHistorytreatmentHistoryTreatmentList {
  treatmentLogOid: number;
  medicineOid: number | null;
  treatmentCode: string;
  treatment: string;
  treatmentDetail: GetDiaryLogHistorytreatmentHistoryTreatmentListTreatmentDetail;
}

export interface GetDiaryLogHistorytreatmentHistoryTreatmentListTreatmentDetail {
  healthGuide: string;
  bedRestStartTime: string;
  bedRestEndTime: string;
  painScale: number;
  bpShrink: string;
  bpRelax: string;
  breath: string;
  tTemperature: string;
  pPressure: string;
}

export interface GetDiaryLogHistorytreatmentHistoryImageList {
  diaryLogOid: number;
  name: string;
  oid: number;
  originName: string;
  path: string;
  registDt: string;
  type: string;
  updateDt: string;
}

// 엑셀 다운로드 [요청]
export interface GetDiaryLogExcelApiForm {
  schoolOid: number | null;
  schoolSub: string;
  startDate: string;
  endDate: string;
  treaterYn: string;
  workerYn: string;
  customYn: string;
  entryTimeYn: string;
  approvalCount: string;
  approvalFirst: string;
  approvalSecond: string;
  approvalThird: string;
  approvalFinalYn: string;
  periodType: string;
  periodValue: string;
  printCount: string | null;
}

export const defaultGetDiaryLogExcelApiForm: GetDiaryLogExcelApiForm = {
  schoolOid: null,
  schoolSub: '',
  startDate: '',
  endDate: '',
  treaterYn: 'N',
  workerYn: 'N',
  customYn: 'Y',
  entryTimeYn: 'N',
  approvalCount: '0',
  approvalFirst: '',
  approvalSecond: '',
  approvalThird: '',
  approvalFinalYn: 'Y',
  periodType: '월별',
  periodValue: '',
  printCount: null,
};

// 로그 일지(처기 기록) 생성/수정 [요청]
export interface PostDiaryLogApiForm {
  diaryLogOid: number | null; // 일지 로그 고유 번호 신규시 null
  memberOid: number | null; // 작성자(보건교사) 고유 번호
  schoolOid: number | null; // 학교 고유 번호
  diaryOid: number | null; // 일지 고유 번호
  flag: string; // 플래그 (예: 'S' = 학생, 'T' = 교직원 등)
  entryTime: string; // 입실 시간 (HH:mm 형식)
  exitTime: string | null; // 퇴실 시간 (HH:mm 형식)
  patientOid: number | null; // 환자(학생/교직원) 고유 번호
  treater: string; // 조치자 이름
  type: string;
  medicalSurveyOid: number | null; // 문진표 고유 번호
}

export const defaultPostDiaryLogApiForm: PostDiaryLogApiForm = {
  diaryLogOid: null,
  memberOid: null,
  schoolOid: null,
  diaryOid: null,
  flag: '',
  entryTime: '',
  exitTime: null,
  patientOid: null,
  treater: '',
  type: '',
  medicalSurveyOid: null,
};

// 타사 보건일지 이관 [요청]
export interface PostDiaryLogTransferApiForm {
  schoolOid: number | null;
  schoolSub: string;
  type: string;
  gyutaeCount?: string | null;
  hasSmileTime?: string | null;
  file: File | null;
}

export const defaultPostDiaryLogTransferApiForm: PostDiaryLogTransferApiForm = {
  schoolOid: null,
  schoolSub: '',
  type: 'GYUTAE',
  gyutaeCount: null,
  hasSmileTime: null,
  file: null,
};

// 일지 실행 취소 [요청]
export interface PostDiaryLogRollbackApiForm {
  schoolOid: number | null;
  memberOid: number | null;
  diaryOid: number | null;
}

export const defaultPostDiaryLogRollbackApiForm: PostDiaryLogRollbackApiForm = {
  schoolOid: null,
  memberOid: null,
  diaryOid: null,
};

// 일지 기록 복사/이동 [요청]
export interface PostDiaryLogMoveApiForm {
  schoolOid: number | null;
  diaryOid: number | null;
  memberOid: number | null;
  type: string;
  startDate: string;
  endDate: string;
  diaryLogOidList: number[];
}

export const defaultPostDiaryLogMoveApiForm: PostDiaryLogMoveApiForm = {
  schoolOid: null,
  diaryOid: null,
  memberOid: null,
  type: 'M',
  startDate: '',
  endDate: '',
  diaryLogOidList: [],
};

// 특정 날짜 일지 조회 [요청]
export interface GetDiaryApiForm {
  schoolOid: number | null;
  date: string;
  schoolSub: string;
}

export const defaultGetDiaryApiForm: GetDiaryApiForm = {
  schoolOid: null,
  date: dayjs().format('YYYY-MM-DD'),
  schoolSub: '',
};

// 특정 날짜 일지 조회 [응답]
export interface GetDiaryForm {
  date: string; // 날짜, 예: "2025-10-16"
  memberOid: number; // 사용자 OID
  memo1: string;
  memo2: string;
  memo3: string;
  memo4: string;
  diaryOid: number; // 일지 OID
  schoolOid: number; // 학교 OID
  schoolSub: string; // 학교 부속 구분
  weather: string; // 날씨 정보
  memo1Name: string;
  memo2Name: string;
  memo3Name: string;
  memo4Name: string;
}

// 증상계통별 일일 집계 [요청]
export interface GetDiaryDiaryOidDailyReportApiForm {
  diaryOid: number | null;
  schoolOid: number | null;
  date: string;
  hasWorker: string;
}

// 특정 날짜 일지 등록 [요청]
export interface PostDiaryApiForm {
  schoolOid: number | null;
  memberOid: number | null;
  date: string;
  weather: string;
  schoolSub: string;
  memo1: string;
  memo2: string;
  memo3: string;
  memo4: string;
}

export const defaultPostDiaryApiForm: PostDiaryApiForm = {
  schoolOid: null,
  memberOid: null,
  date: '',
  weather: '',
  schoolSub: '',
  memo1: '',
  memo2: '',
  memo3: '',
  memo4: '',
};

// 특정 날짜 일지 등록 [응답]
export interface PostDiaryForm {
  diaryOid: number;
  schoolOid: number;
  memberOid: number;
  date: string;
  weather: string;
  schoolSub: string;
  memo1: string;
  memo2: string;
  memo3: string;
  memo4: string;
}

// 메인페이지 메모 배너 내용 수정
export interface PutDiaryBannerContentApiForm {
  type: string;
  content: string;
  schoolSub: string;
  date: string;
  schoolOid: number | null;
}

export const defaultPutDiaryBannerContentApiForm: PutDiaryBannerContentApiForm =
  {
    type: '',
    content: '',
    schoolSub: '',
    date: dayjs().format('YYYY-MM-DD'),
    schoolOid: null,
  };

// 보건실 이용 현황 목록 조회 [요청]
export interface GetDiaryLogStatusApiForm {
  schoolOid: number | null; // 학교 oid
  hasStudent: string; // 학생 대상 여부 (boolean string)
  hasWorker: string; // 교직원 대상 여부 (boolean string)
  hasToCare: string; // 요보호 대상 여부 (boolean string)
  hasSpecial: string; // 특수반 대상 여부 (boolean string)
  schoolSub: string; // 학교 급
  grade: string; // 학년
  className: string; // 반
  startDate: string; // 시작일
  endDate: string; // 종료일
  symptom: string; // 증상
  treatment: string; // 처치
  name: string; // 이름
  treater: string; // 처치자
}

export const defaultGetDiaryLogStatusApiForm: GetDiaryLogStatusApiForm = {
  schoolOid: null,
  hasStudent: 'false',
  hasWorker: 'false',
  hasToCare: 'false',
  hasSpecial: 'false',
  schoolSub: '',
  grade: '',
  className: '',
  startDate: dayjs().startOf('month').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
  symptom: '',
  treatment: '',
  name: '',
  treater: '',
};

// 보건실 이용 현황 목록 조회 [응답]
export interface GetDiaryLogStatusForm {
  oid: number;
  flag: string;
  personalNumber: string;
  grade: string;
  className: string;
  name: string;
  gender: string;
  symptom: string;
  treatment: string;
  date: string; // ISO datetime string
  author: string;
  tocareYn: string;
  specialYn: string;
  imageList: GetDiaryLogStatusFormImageList[];
  category: string | null;
  ltime: string | null;
}

export interface GetDiaryLogStatusFormImageList {
  oid: number;
  diaryLogOid: number;
  name: string;
  originName: string;
  path: string;
  registDt: string; // ISO datetime string
  updateDt: string; // ISO datetime string
  type: string;
}

// 보건실 이용현황 엑셀 다운로드 [요청]
export interface GetDiaryLogStatusExcelApiForm {
  schoolOid: number | null; // 학교 oid
  hasStudent: string; // 학생 대상 여부 (boolean string)
  hasWorker: string; // 교직원 대상 여부 (boolean string)
  hasToCare: string; // 요보호 대상 여부 (boolean string)
  hasSpecial: string; // 특수반 대상 여부 (boolean string)
  schoolSub: string; // 학교 급
  grade: string; // 학년
  className: string; // 반
  startDate: string; // 시작일
  endDate: string; // 종료일
  symptom: string; // 증상
  treatment: string; // 처치
  treater: string; // 처치자
}

export const defaultGetDiaryLogStatusExcelApiForm: GetDiaryLogStatusExcelApiForm =
  {
    schoolOid: null,
    hasStudent: 'false',
    hasWorker: 'false',
    hasToCare: 'false',
    hasSpecial: 'false',
    schoolSub: '',
    grade: '',
    className: '',
    startDate: '',
    endDate: '',
    symptom: '',
    treatment: '',
    treater: '',
  };

// 과거 치료 기록 행 번호(실제 처치 및 처방의 몇 번째 행 인지) 조회 [요청]
export interface GetDiaryLogHistoryOrderNoApiForm {
  diaryOid: number | null;
  diaryLogOid: number | null;
}

// 보건이용기록 처치/처방 복사 (처방 버튼) [요청]
export interface PostDiaryLogCopyTreatmentFromHistoryApiForm {
  sourceDiaryLogOid: number;
  targetDiaryLogOid: number;
}
