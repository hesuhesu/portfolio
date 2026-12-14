import dayjs from 'dayjs';

// 메인페이지 유저 검색 [요청]
export interface GetMainUserApiForm {
  name: string;
  schoolOid: number | null;
  year: string;
  schoolSub: string;
}
export const defaultGetMainUserApiForm: GetMainUserApiForm = {
  name: '',
  schoolOid: null,
  year: dayjs().format('YYYY'),
  schoolSub: '',
};
// 메인페이지 유저 검색 [응답]
export interface GetMainUserForm {
  type: string;
  oid: string;
  schoolOid: string;
  classroom: string;
  name: string;
  gender: string;
}

// 메인페이지 일일 집계 [요청]
export interface GetMainDailyReportApiForm {
  schoolOid: number | null;
  diaryOid: number | null;
  date: string;
  hasWorker: string;
}
export const defaultGetMainDailyReportApiForm: GetMainDailyReportApiForm = {
  schoolOid: null,
  diaryOid: null,
  date: dayjs().format('YYYY-MM-DD'),
  hasWorker: 'true',
};
// 메인페이지 일일 집계 [응답]
export interface GetMainDailyReportForm {
  scName: string;
  totalCount: number;
}

// 메인페이지 종합 데이터 조회 [요청]
export interface GetMainAllApiForm {
  schoolOid: number | null;
  schoolSub: string;
  diaryOid: number | null;
  date: string;
}
export const defaultGetMainAllApiForm: GetMainAllApiForm = {
  schoolOid: null,
  schoolSub: '',
  diaryOid: null,
  date: dayjs().format('YYYY-MM-DD'),
};
// 메인페이지 종합 데이터 조회 [응답]
export interface GetMainAllForm {
  mainBanner: mainBannerForm;
  dugQnaList: dugQnaListForm[];
  planFormList: planFormListForm[];
  qnaList: qnaListForm[];
  treatmentWaitingList: treatmentWaitingListForm[];
  schoolInfo: schoolInfoForm;
  diaryInfo: diaryInfoForm;
  dailyReport: dailyReportForm[];
}
export interface mainBannerForm {
  count: number;
  bigBannerFile: string;
  bigBannerFileName: string;
  bigBannerUrl: string;
  smallBanner1File: string;
  smallBanner1FileName: string;
  smallBanner1Url: string;
  smallBanner2File: string;
  smallBanner2FileName: string;
  smallBanner2Url: string;
}

export interface dugQnaListForm {
  oid: number;
  title: string;
  createDt: string; // ISO date string
  url: string;
}

export interface planFormListForm {
  oid: number;
  title: string;
  createDt: string; // ISO date string
  url: string;
}

export interface qnaListForm {
  oid: number;
  title: string;
}

export interface studentForm {
  schoolType: string;
  grade: string;
  classNumber: string;
  studentNumber: string;
  name: string;
  gender: string;
  tocareYn: string;
  specialYn: string;
  healthMemo: string;
  caution: string;
}

export interface treatmentWaitingListForm {
  oid: number;
  state: number;
  student: studentForm;
}

export interface schoolInfoForm {
  oid: number;
  schoolName: string;
  type: string;
  schoolSub: string;
  businessNum: string;
  zip: string;
  addr1: string;
  addr2: string;
  registDt: string; // ISO date string
  updateDt: string; // ISO date string
  memo1Name: string;
  memo2Name: string;
  memo3Name: string;
  memo4Name: string;
  region01: string;
  region02: string;
  paidYn: string;
  caution: string;
}

export interface diaryInfoForm {
  date: string;
  memberOid: number;
  memo1: string;
  memo2: string;
  memo3: string;
  memo4: string;
  diaryOid: number;
  schoolOid: number;
  schoolSub: string;
  weather: string;
}

export interface dailyReportForm {
  scName: string;
  totalCount: number;
}
