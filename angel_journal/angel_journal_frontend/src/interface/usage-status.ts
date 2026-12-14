import dayjs from 'dayjs';

// 병원이송현황 목록 조회 [요청]
export interface GetUsageStatusStudentHospitalTransferApiForm {
  schoolOid: number | null;
  startDate: string;
  endDate: string;
  grade: string;
  className: string;
  schoolSub: string; // 지정된 값만
  name: string | null;
}
export const defaultGetUsageStatusStudentHospitalTransferApiForm: GetUsageStatusStudentHospitalTransferApiForm =
  {
    schoolOid: null,
    startDate: dayjs().startOf('month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };
// 병원이송현황 목록 조회 [응답]
export interface GetUsageStatusStudentHospitalTransferForm {
  diaryLogOid: number;
  flag: string;
  grade: string;
  className: string;
  name: string;
  date: string;
  gender: string;
  symptom: string;
  treatCd: string;
  treatment: string;
  specialYn: string;
  tocareYn: string;
  hospitalTransferFileOid: number | null;
  hospitalTransferOid: number | null;
}

// 병원이송현황 목록 엑셀 다운로드 [요청]
export interface GetUsageStatusStudentHospitalTransferExcelApiForm {
  schoolOid: number | null;
  startDate: string;
  endDate: string;
  grade: string;
  className: string;
  schoolSub: string; // 지정된 값만
  name: string | null;
}
export const defaultGetUsageStatusStudentHospitalTransferExcelApiForm: GetUsageStatusStudentHospitalTransferExcelApiForm =
  {
    schoolOid: null,
    startDate: '',
    endDate: '',
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };

// 다빈도 이용학생 목록 조회 [요청]
export interface GetUsageStatusStudentHighFrequencyApiForm {
  schoolOid: number | null;
  startDate: string;
  endDate: string;
  grade: string;
  className: string;
  schoolSub: string; // 지정된 값만
  name: string | null;
}
export const defaultGetUsageStatusStudentHighFrequencyApiForm: GetUsageStatusStudentHighFrequencyApiForm =
  {
    schoolOid: null,
    startDate: dayjs().startOf('month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };
// 다빈도 이용학생 목록 조회 [응답]
export interface GetUsageStatusStudentHighFrequencyForm {
  oid: number;
  stdIdfyNo: string;
  grade: string;
  className: string;
  schoolSub: string;
  name: string;
  gender: string;
  count: number;
  specialYn: string;
  tocareYn: string;
  caution: string;
  healthMemo: string;
  startDate: string;
  endDate: string;
}

// 다빈도 이용학생 목록 엑셀 다운로드 [요청]
export interface GetUsageStatusStudentHighFrequencyExcelApiForm {
  schoolOid: number | null;
  startDate: string;
  endDate: string;
  grade: string;
  className: string;
  schoolSub: string; // 지정된 값만
  name: string | null;
}
export const defaultGetUsageStatusStudentHighFrequencyExcelApiForm: GetUsageStatusStudentHighFrequencyExcelApiForm =
  {
    schoolOid: null,
    startDate: '',
    endDate: '',
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };

// 건강상담 이용현황 목록 조회 [요청]
export interface GetUsageStatusStudentHealthConsultationApiForm {
  schoolOid: number | null;
  startDate: string;
  endDate: string;
  grade: string;
  className: string;
  schoolSub: string; // 지정된 값만
  name: string | null;
}
export const defaultGetUsageStatusStudentHealthConsultationApiForm: GetUsageStatusStudentHealthConsultationApiForm =
  {
    schoolOid: null,
    startDate: dayjs().startOf('month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };
// 건강상담 이용현황 목록 조회 [응답]
export interface GetUsageStatusStudentHealthConsultationForm {
  diaryLogOid: number;
  flag: string;
  grade: string;
  className: string;
  name: string;
  date: string;
  gender: string;
  symptom: string;
  treatCd: string;
  treatment: string;
  specialYn: string;
  tocareYn: string;
  healthConsultationCardFileOid: number | null;
  healthConsultationCardOid: number | null;
  healthMemo: string | null;
  caution: string | null;
  stdNo: string | null;
}

// 건강상담 이용현황 목록 엑셀 다운로드 [요청]
export interface GetUsageStatusStudentHealthConsultationExcelApiForm {
  schoolOid: number | null;
  startDate: string;
  endDate: string;
  grade: string;
  className: string;
  schoolSub: string; // 지정된 값만
  name: string | null;
}
export const defaultGetUsageStatusStudentHealthConsultationExcelApiForm: GetUsageStatusStudentHealthConsultationExcelApiForm =
  {
    schoolOid: null,
    startDate: '',
    endDate: '',
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };

// 병원이송 기록 내용 생성/업데이트 [요청]
export interface PostUsageStatusStudentHospitalTransferApiForm {
  oid: number | null;
  diaryLogOid: number | null;
  date: string;
  gradeClass: string;
  studentName: string;
  gender: string;
  guardianTel: string;
  teacher: string;
  symptom: string;
  muscul1Yn: string;
  muscul2Yn: string;
  muscul3Yn: string;
  muscul4Yn: string;
  muscul5Yn: string;
  muscul6Yn: string;
  muscul6Content: string;
  circul1Yn: string;
  circul2Yn: string;
  circul3Yn: string;
  circul4Yn: string;
  circul4Content: string;
  breath1Yn: string;
  breath2Yn: string;
  breath3Yn: string;
  breath3Content: string;
  neural1Yn: string;
  neural1Content: string;
  neural2Yn: string;
  neural2Content: string;
  neural3Yn: string;
  neural3Content: string;
  neural4Yn: string;
  digest1Yn: string;
  digest2Yn: string;
  digest3Yn: string;
  digest4Yn: string;
  digest5Yn: string;
  digest5Content: string;
  conscious1Yn: string;
  conscious2Yn: string;
  conscious3Yn: string;
  conscious4Yn: string;
  occurPlace: string;
  occurFirstWitness: string;
  vsBloodPressure: string;
  vsPulse: string;
  vsBreath: string;
  vsBodyTemperature: string;
  vsSp02: string;
  vsEtc: string;
  accidentOverview: string;
  treatContent: string;
  transferCar1Yn: string;
  transferCar2Yn: string;
  transferCar3Yn: string;
  transferCar3Content: string;
  transferPerson1Yn: string;
  transferPerson2Yn: string;
  transferPerson3Yn: string;
  transferPerson4Yn: string;
  transferPerson5Yn: string;
  transferPerson5Content: string;
  transferHospital: string;
  occurFirstFoundTime: string | null;
  occurTeacherTime: string | null;
  vsCheckTime: string | null;
  treatTime: string | null;
  transferTime: string | null;
}
export const defaultPostUsageStatusStudentHospitalTransferApiForm: PostUsageStatusStudentHospitalTransferApiForm =
  {
    oid: null,
    diaryLogOid: null,
    date: '',
    gradeClass: '',
    studentName: '',
    gender: '',
    guardianTel: '',
    teacher: '',
    symptom: '',

    muscul1Yn: 'N',
    muscul2Yn: 'N',
    muscul3Yn: 'N',
    muscul4Yn: 'N',
    muscul5Yn: 'N',
    muscul6Yn: 'N',
    muscul6Content: '',

    circul1Yn: 'N',
    circul2Yn: 'N',
    circul3Yn: 'N',
    circul4Yn: 'N',
    circul4Content: '',

    breath1Yn: 'N',
    breath2Yn: 'N',
    breath3Yn: 'N',
    breath3Content: '',

    neural1Yn: 'N',
    neural1Content: '',
    neural2Yn: 'N',
    neural2Content: '',
    neural3Yn: 'N',
    neural3Content: '',
    neural4Yn: 'N',

    digest1Yn: 'N',
    digest2Yn: 'N',
    digest3Yn: 'N',
    digest4Yn: 'N',
    digest5Yn: 'N',
    digest5Content: '',

    conscious1Yn: 'N',
    conscious2Yn: 'N',
    conscious3Yn: 'N',
    conscious4Yn: 'N',

    occurPlace: '',
    occurFirstWitness: '',
    occurFirstFoundTime: '',
    occurTeacherTime: '',

    vsCheckTime: '',
    vsBloodPressure: '',
    vsPulse: '',
    vsBreath: '',
    vsBodyTemperature: '',
    vsSp02: '',
    vsEtc: '',

    accidentOverview: '',

    treatTime: '',
    treatContent: '',

    transferTime: '',
    transferCar1Yn: 'N',
    transferCar2Yn: 'N',
    transferCar3Yn: 'N',
    transferCar3Content: '',

    transferPerson1Yn: 'N',
    transferPerson2Yn: 'N',
    transferPerson3Yn: 'N',
    transferPerson4Yn: 'N',
    transferPerson5Yn: 'N',
    transferPerson5Content: '',

    transferHospital: '',
  };

// 건강상담 및 상담카드 내용 생성/업데이트 [요청]
export interface PostUsageStatusStudentHealthConsultationApiForm {
  oid: number | null;
  diaryLogOid: number | null;

  studentName: string;
  gradeClass: string;
  studentNumber: string;
  number: string;
  gender: string;

  guardian1Name: string;
  guardian1Tel: string;
  guardian2Name: string;
  guardian2Tel: string;

  hospitalName: string;
  hospitalDepartment: string;
  treatment: string;
  healthMemo: string;
  caution: string;

  diseaseName: string;
  diseaseHistory: string;
  memo: string;

  consult1Date: string;
  consult1Content: string;
  consult1Memo: string;

  consult2Date: string;
  consult2Content: string;
  consult2Memo: string;

  consult3Date: string;
  consult3Content: string;
  consult3Memo: string;

  consult4Date: string;
  consult4Content: string;
  consult4Memo: string;

  consult5Date: string;
  consult5Content: string;
  consult5Memo: string;

  consult6Date: string;
  consult6Content: string;
  consult6Memo: string;

  consult7Date: string;
  consult7Content: string;
  consult7Memo: string;

  consult8Date: string;
  consult8Content: string;
  consult8Memo: string;

  consult9Date: string;
  consult9Content: string;
  consult9Memo: string;

  consult10Date: string;
  consult10Content: string;
  consult10Memo: string;

  consult11Date: string;
  consult11Content: string;
  consult11Memo: string;

  consult12Date: string;
  consult12Content: string;
  consult12Memo: string;

  consult13Date: string;
  consult13Content: string;
  consult13Memo: string;

  consult14Date: string;
  consult14Content: string;
  consult14Memo: string;
}
export const defaultPostUsageStatusStudentHealthConsultationApiForm: PostUsageStatusStudentHealthConsultationApiForm =
  {
    oid: null,
    diaryLogOid: null,

    studentName: '',
    gradeClass: '',
    studentNumber: '',
    number: '',
    gender: '',

    guardian1Name: '',
    guardian1Tel: '',
    guardian2Name: '',
    guardian2Tel: '',

    hospitalName: '',
    hospitalDepartment: '',
    treatment: '',
    healthMemo: '',
    caution: '',

    diseaseName: '',
    diseaseHistory: '',
    memo: '',

    consult1Date: '',
    consult1Content: '',
    consult1Memo: '',

    consult2Date: '',
    consult2Content: '',
    consult2Memo: '',

    consult3Date: '',
    consult3Content: '',
    consult3Memo: '',

    consult4Date: '',
    consult4Content: '',
    consult4Memo: '',

    consult5Date: '',
    consult5Content: '',
    consult5Memo: '',

    consult6Date: '',
    consult6Content: '',
    consult6Memo: '',

    consult7Date: '',
    consult7Content: '',
    consult7Memo: '',

    consult8Date: '',
    consult8Content: '',
    consult8Memo: '',

    consult9Date: '',
    consult9Content: '',
    consult9Memo: '',

    consult10Date: '',
    consult10Content: '',
    consult10Memo: '',

    consult11Date: '',
    consult11Content: '',
    consult11Memo: '',

    consult12Date: '',
    consult12Content: '',
    consult12Memo: '',

    consult13Date: '',
    consult13Content: '',
    consult13Memo: '',

    consult14Date: '',
    consult14Content: '',
    consult14Memo: '',
  };

// 건강상담 카드 최근 저장 데이터 조회 [응답]
export interface GetUsageStatusStudentHealthConsultationLastForm {
  oid: number;
  diaryLogOid: number;
  studentName: string;
  gradeClass: string;
  studentNumber: string;
  number: number;
  gender: string;
  guardian1Name: string;
  guardian1Tel: string;
  guardian2Name: string;
  guardian2Tel: string;
  hospitalName: string;
  hospitalDepartment: string;
  treatment: string;
  healthMemo: string;
  caution: string;
  diseaseName: string;
  diseaseHistory: string;
  memo: string;
  registMemoid: number;
  updateMemoid: number;
  registDt: string;
  updateDt: string;
  consult1Date: string;
  consult1Content: string;
  consult1Memo: string;
  consult2Date: string;
  consult2Content: string;
  consult2Memo: string;
  consult3Date: string;
  consult3Content: string;
  consult3Memo: string;
  consult4Date: string;
  consult4Content: string;
  consult4Memo: string;
  consult5Date: string;
  consult5Content: string;
  consult5Memo: string;
  consult6Date: string;
  consult6Content: string;
  consult6Memo: string;
  consult7Date: string;
  consult7Content: string;
  consult7Memo: string;
  consult8Date: string;
  consult8Content: string;
  consult8Memo: string;
  consult9Date: string;
  consult9Content: string;
  consult9Memo: string;
  consult10Date: string;
  consult10Content: string;
  consult10Memo: string;
  consult11Date: string;
  consult11Content: string;
  consult11Memo: string;
  consult12Date: string;
  consult12Content: string;
  consult12Memo: string;
  consult13Date: string;
  consult13Content: string;
  consult13Memo: string;
  consult14Date: string;
  consult14Content: string;
  consult14Memo: string;
  lastDiaryLogOid: number;
}
