export interface GetUsageStatusStudentHospitalTransferApiForm {
  schoolOid: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  className?: string;
  schoolSub?: string;
  name?: string;
}

export const defaultGetUsageStatusStudentHospitalTransferApiForm: GetUsageStatusStudentHospitalTransferApiForm =
  {
    schoolOid: '',
    startDate: '',
    endDate: '',
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };

export interface PostUsageStatusStudentHospitalTransferApiForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  date?: string;
  gradeClass?: string;
  studentName?: string;
  gender?: string;
  guardianTel?: string;
  teacher?: string;
  symptom?: string;
  muscul1Yn: string;
  muscul2Yn: string;
  muscul3Yn: string;
  muscul4Yn: string;
  muscul5Yn: string;
  muscul6Yn: string;
  muscul6Content?: string;
  circul1Yn: string;
  circul2Yn: string;
  circul3Yn: string;
  circul4Yn: string;
  circul4Content?: string;
  breath1Yn: string;
  breath2Yn: string;
  breath3Yn: string;
  breath3Content?: string;
  neural1Yn: string;
  neural1Content?: string;
  neural2Yn: string;
  neural2Content?: string;
  neural3Yn: string;
  neural3Content?: string;
  neural4Yn: string;
  digest1Yn: string;
  digest2Yn: string;
  digest3Yn: string;
  digest4Yn: string;
  digest5Yn: string;
  digest5Content?: string;
  conscious1Yn: string;
  conscious2Yn: string;
  conscious3Yn: string;
  conscious4Yn: string;
  occurPlace?: string;
  occurFirstWitness?: string;
  occurFirstFoundTime?: string;
  occurTeacherTime?: string;
  vsCheckTime?: string;
  vsBloodPressure?: string;
  vsPulse?: string;
  vsBreath?: string;
  vsBodyTemperature?: string;
  vsSp02?: string;
  vsEtc?: string;
  accidentOverview?: string;
  treatTime?: string;
  treatContent?: string;
  transferTime?: string;
  transferCar1Yn?: string;
  transferCar2Yn?: string;
  transferCar3Yn?: string;
  transferCar3Content?: string;
  transferPerson1Yn: string;
  transferPerson2Yn: string;
  transferPerson3Yn: string;
  transferPerson4Yn: string;
  transferPerson5Yn: string;
  transferPerson5Content?: string;
  transferHospital?: string;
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
    muscul1Yn: '',
    muscul2Yn: '',
    muscul3Yn: '',
    muscul4Yn: '',
    muscul5Yn: '',
    muscul6Yn: '',
    muscul6Content: '',
    circul1Yn: '',
    circul2Yn: '',
    circul3Yn: '',
    circul4Yn: '',
    circul4Content: '',
    breath1Yn: '',
    breath2Yn: '',
    breath3Yn: '',
    breath3Content: '',
    neural1Yn: '',
    neural1Content: '',
    neural2Yn: '',
    neural2Content: '',
    neural3Yn: '',
    neural3Content: '',
    neural4Yn: '',
    digest1Yn: '',
    digest2Yn: '',
    digest3Yn: '',
    digest4Yn: '',
    digest5Yn: '',
    digest5Content: '',
    conscious1Yn: '',
    conscious2Yn: '',
    conscious3Yn: '',
    conscious4Yn: '',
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
    transferCar1Yn: '',
    transferCar2Yn: '',
    transferCar3Yn: '',
    transferCar3Content: '',
    transferPerson1Yn: '',
    transferPerson2Yn: '',
    transferPerson3Yn: '',
    transferPerson4Yn: '',
    transferPerson5Yn: '',
    transferPerson5Content: '',
    transferHospital: '',
  };

export interface PostUsageStatusStudentHospitalTransferForm {
  oid?: number | null;
  date?: string;
  diaryLogOid?: number | null;
  gradeClass?: string;
  studentName?: string;
  gender?: string;
  guardianTel?: string;
  teacher?: string;
  symptom?: string;
  muscul1Yn?: string;
  muscul2Yn?: string;
  muscul3Yn?: string;
  muscul4Yn?: string;
  muscul5Yn?: string;
  muscul6Yn?: string;
  muscul6Content?: string;
  circul1Yn?: string;
  circul2Yn?: string;
  circul3Yn?: string;
  circul4Yn?: string;
  circul4Content?: string;
  breath1Yn?: string;
  breath2Yn?: string;
  breath3Yn?: string;
  breath3Content?: string;
  neural1Yn?: string;
  neural1Content?: string;
  neural2Yn?: string;
  neural2Content?: string;
  neural3Yn?: string;
  neural3Content?: string;
  neural4Yn?: string;
  digest1Yn?: string;
  digest2Yn?: string;
  digest3Yn?: string;
  digest4Yn?: string;
  digest5Yn?: string;
  digest5Content?: string;
  conscious1Yn?: string;
  conscious2Yn?: string;
  conscious3Yn?: string;
  conscious4Yn?: string;
  occurPlace?: string;
  occurFirstWitness?: string;
  occurFirstFoundTime?: string;
  occurTeacherTime?: string;
  vsCheckTime?: string;
  vsBloodPressure?: string;
  vsPulse?: string;
  vsBreath?: string;
  vsBodyTemperature?: string;
  vsSp02?: string;
  vsEtc?: string;
  accidentOverview?: string;
  treatTime?: string;
  treatContent?: string;
  transferTime?: string;
  transferCar1Yn?: string;
  transferCar2Yn?: string;
  transferCar3Yn?: string;
  transferCar3Content?: string;
  transferPerson1Yn?: string;
  transferPerson2Yn?: string;
  transferPerson3Yn?: string;
  transferPerson4Yn?: string;
  transferPerson5Yn?: string;
  transferPerson5Content?: string;
  transferHospital?: string;
  registMemoid?: number | null;
  updateMemoid?: number | null;
  registDt?: string;
  updateDt?: string;
}

export interface GetUsageStatusStudentHealthConsultationApiForm {
  schoolOid: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  className?: string;
  schoolSub?: string;
  name?: string;
}

export const defaultGetUsageStatusStudentHealthConsultationApiForm: GetUsageStatusStudentHealthConsultationApiForm =
  {
    schoolOid: '',
    startDate: '',
    endDate: '',
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };

export interface PostUsageStatusStudentHealthConsultationApiForm {
  oid?: number | null;
  diaryLogOid: number | null;
  studentName?: string;
  gradeClass?: string;
  studentNumber?: string;
  number?: string;
  gender?: string;
  guardian1Name?: string;
  guardian1Tel?: string;
  guardian2Name?: string;
  guardian2Tel?: string;
  hospitalName?: string;
  hospitalDepartment?: string;
  treatment?: string;
  healthMemo?: string;
  caution?: string;
  diseaseName?: string;
  diseaseHistory?: string;
  memo?: string;
  consult1Date?: string;
  consult1Content?: string;
  consult1Memo?: string;
  consult2Date?: string;
  consult2Content?: string;
  consult2Memo?: string;
  consult3Date?: string;
  consult3Content?: string;
  consult3Memo?: string;
  consult4Date?: string;
  consult4Content?: string;
  consult4Memo?: string;
  consult5Date?: string;
  consult5Content?: string;
  consult5Memo?: string;
  consult6Date?: string;
  consult6Content?: string;
  consult6Memo?: string;
  consult7Date?: string;
  consult7Content?: string;
  consult7Memo?: string;
  consult8Date?: string;
  consult8Content?: string;
  consult8Memo?: string;
  consult9Date?: string;
  consult9Content?: string;
  consult9Memo?: string;
  consult10Date?: string;
  consult10Content?: string;
  consult10Memo?: string;
  consult11Date?: string;
  consult11Content?: string;
  consult11Memo?: string;
  consult12Date?: string;
  consult12Content?: string;
  consult12Memo?: string;
  consult13Date?: string;
  consult13Content?: string;
  consult13Memo?: string;
  consult14Date?: string;
  consult14Content?: string;
  consult14Memo?: string;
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

export interface PostUsageStatusStudentHealthConsultationForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  studentName?: string;
  gradeClass?: string;
  studentNumber?: string;
  number?: string;
  gender?: string;
  guardian1Name?: string;
  guardian1Tel?: string;
  guardian2Name?: string;
  guardian2Tel?: string;
  hospitalName?: string;
  hospitalDepartment?: string;
  treatment?: string;
  healthMemo?: string;
  caution?: string;
  diseaseName?: string;
  diseaseHistory?: string;
  memo?: string;
  registMemoid?: number | null;
  updateMemoid?: number | null;
  registDt?: string;
  updateDt?: string;
  consult1Date?: string;
  consult1Content?: string;
  consult1Memo?: string;
  consult2Date?: string;
  consult2Content?: string;
  consult2Memo?: string;
  consult3Date?: string;
  consult3Content?: string;
  consult3Memo?: string;
  consult4Date?: string;
  consult4Content?: string;
  consult4Memo?: string;
  consult5Date?: string;
  consult5Content?: string;
  consult5Memo?: string;
  consult6Date?: string;
  consult6Content?: string;
  consult6Memo?: string;
  consult7Date?: string;
  consult7Content?: string;
  consult7Memo?: string;
  consult8Date?: string;
  consult8Content?: string;
  consult8Memo?: string;
  consult9Date?: string;
  consult9Content?: string;
  consult9Memo?: string;
  consult10Date?: string;
  consult10Content?: string;
  consult10Memo?: string;
  consult11Date?: string;
  consult11Content?: string;
  consult11Memo?: string;
  consult12Date?: string;
  consult12Content?: string;
  consult12Memo?: string;
  consult13Date?: string;
  consult13Content?: string;
  consult13Memo?: string;
  consult14Date?: string;
  consult14Content?: string;
  consult14Memo?: string;
}

export interface GetUsageStatusStudentHospitalTransferOidApiForm {
  oid: string | number;
}

export const defaultGetUsageStatusStudentHospitalTransferOidApiForm: GetUsageStatusStudentHospitalTransferOidApiForm =
  {
    oid: '',
  };

export interface GetUsageStatusStudentHospitalTransferOidForm {
  oid?: number | null;
  date?: string;
  diaryLogOid?: number | null;
  gradeClass?: string;
  studentName?: string;
  gender?: string;
  guardianTel?: string;
  teacher?: string;
  symptom?: string;
  muscul1Yn?: string;
  muscul2Yn?: string;
  muscul3Yn?: string;
  muscul4Yn?: string;
  muscul5Yn?: string;
  muscul6Yn?: string;
  muscul6Content?: string;
  circul1Yn?: string;
  circul2Yn?: string;
  circul3Yn?: string;
  circul4Yn?: string;
  circul4Content?: string;
  breath1Yn?: string;
  breath2Yn?: string;
  breath3Yn?: string;
  breath3Content?: string;
  neural1Yn?: string;
  neural1Content?: string;
  neural2Yn?: string;
  neural2Content?: string;
  neural3Yn?: string;
  neural3Content?: string;
  neural4Yn?: string;
  digest1Yn?: string;
  digest2Yn?: string;
  digest3Yn?: string;
  digest4Yn?: string;
  digest5Yn?: string;
  digest5Content?: string;
  conscious1Yn?: string;
  conscious2Yn?: string;
  conscious3Yn?: string;
  conscious4Yn?: string;
  occurPlace?: string;
  occurFirstWitness?: string;
  occurFirstFoundTime?: string;
  occurTeacherTime?: string;
  vsCheckTime?: string;
  vsBloodPressure?: string;
  vsPulse?: string;
  vsBreath?: string;
  vsBodyTemperature?: string;
  vsSp02?: string;
  vsEtc?: string;
  accidentOverview?: string;
  treatTime?: string;
  treatContent?: string;
  transferTime?: string;
  transferCar1Yn?: string;
  transferCar2Yn?: string;
  transferCar3Yn?: string;
  transferCar3Content?: string;
  transferPerson1Yn?: string;
  transferPerson2Yn?: string;
  transferPerson3Yn?: string;
  transferPerson4Yn?: string;
  transferPerson5Yn?: string;
  transferPerson5Content?: string;
  transferHospital?: string;
  registMemoid?: number | null;
  updateMemoid?: number | null;
  registDt?: string;
  updateDt?: string;
}

export interface GetUsageStatusStudentHospitalTransferOidExcelApiForm {
  oid: string | number;
}

export const defaultGetUsageStatusStudentHospitalTransferOidExcelApiForm: GetUsageStatusStudentHospitalTransferOidExcelApiForm =
  {
    oid: '',
  };

export interface GetUsageStatusStudentHospitalTransferExcelApiForm {
  schoolOid: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  className?: string;
  schoolSub?: string;
  name?: string;
}

export const defaultGetUsageStatusStudentHospitalTransferExcelApiForm: GetUsageStatusStudentHospitalTransferExcelApiForm =
  {
    schoolOid: '',
    startDate: '',
    endDate: '',
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };

export interface GetUsageStatusStudentHighFrequencyApiForm {
  schoolOid: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  className?: string;
  schoolSub?: string;
  name?: string;
}

export const defaultGetUsageStatusStudentHighFrequencyApiForm: GetUsageStatusStudentHighFrequencyApiForm =
  {
    schoolOid: '',
    startDate: '',
    endDate: '',
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };

export interface GetUsageStatusStudentHighFrequencyExcelApiForm {
  schoolOid: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  className?: string;
  schoolSub?: string;
  name?: string;
}

export const defaultGetUsageStatusStudentHighFrequencyExcelApiForm: GetUsageStatusStudentHighFrequencyExcelApiForm =
  {
    schoolOid: '',
    startDate: '',
    endDate: '',
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };

export interface GetUsageStatusStudentHealthConsultationOidApiForm {
  oid: string | number;
}

export const defaultGetUsageStatusStudentHealthConsultationOidApiForm: GetUsageStatusStudentHealthConsultationOidApiForm =
  {
    oid: '',
  };

export interface GetUsageStatusStudentHealthConsultationOidForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  studentName?: string;
  gradeClass?: string;
  studentNumber?: string;
  number?: string;
  gender?: string;
  guardian1Name?: string;
  guardian1Tel?: string;
  guardian2Name?: string;
  guardian2Tel?: string;
  hospitalName?: string;
  hospitalDepartment?: string;
  treatment?: string;
  healthMemo?: string;
  caution?: string;
  diseaseName?: string;
  diseaseHistory?: string;
  memo?: string;
  registMemoid?: number | null;
  updateMemoid?: number | null;
  registDt?: string;
  updateDt?: string;
  consult1Date?: string;
  consult1Content?: string;
  consult1Memo?: string;
  consult2Date?: string;
  consult2Content?: string;
  consult2Memo?: string;
  consult3Date?: string;
  consult3Content?: string;
  consult3Memo?: string;
  consult4Date?: string;
  consult4Content?: string;
  consult4Memo?: string;
  consult5Date?: string;
  consult5Content?: string;
  consult5Memo?: string;
  consult6Date?: string;
  consult6Content?: string;
  consult6Memo?: string;
  consult7Date?: string;
  consult7Content?: string;
  consult7Memo?: string;
  consult8Date?: string;
  consult8Content?: string;
  consult8Memo?: string;
  consult9Date?: string;
  consult9Content?: string;
  consult9Memo?: string;
  consult10Date?: string;
  consult10Content?: string;
  consult10Memo?: string;
  consult11Date?: string;
  consult11Content?: string;
  consult11Memo?: string;
  consult12Date?: string;
  consult12Content?: string;
  consult12Memo?: string;
  consult13Date?: string;
  consult13Content?: string;
  consult13Memo?: string;
  consult14Date?: string;
  consult14Content?: string;
  consult14Memo?: string;
}

export interface GetUsageStatusStudentHealthConsultationOidExcelApiForm {
  oid: string | number;
}

export const defaultGetUsageStatusStudentHealthConsultationOidExcelApiForm: GetUsageStatusStudentHealthConsultationOidExcelApiForm =
  {
    oid: '',
  };

export interface GetUsageStatusStudentHealthConsultationExcelApiForm {
  schoolOid: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  className?: string;
  schoolSub?: string;
  name?: string;
}

export const defaultGetUsageStatusStudentHealthConsultationExcelApiForm: GetUsageStatusStudentHealthConsultationExcelApiForm =
  {
    schoolOid: '',
    startDate: '',
    endDate: '',
    grade: '',
    className: '',
    schoolSub: '',
    name: '',
  };
