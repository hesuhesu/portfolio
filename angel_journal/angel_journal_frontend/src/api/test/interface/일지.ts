export interface PutDiaryBannerContentApiForm {
  type: string;
  content?: string;
  schoolSub: string;
  date: string;
  schoolOid: number | null;
}

export const defaultPutDiaryBannerContentApiForm: PutDiaryBannerContentApiForm =
  {
    type: '',
    content: '',
    schoolSub: '',
    date: '',
    schoolOid: null,
  };

export interface GetDiaryApiForm {
  schoolOid: string;
  date: string;
  schoolSub?: string;
}

export const defaultGetDiaryApiForm: GetDiaryApiForm = {
  schoolOid: '',
  date: '',
  schoolSub: '',
};

export interface GetDiaryForm {
  date?: string;
  memberOid?: number | null;
  memo1?: string;
  memo2?: string;
  memo3?: string;
  memo4?: string;
  diaryOid?: number | null;
  schoolOid?: number | null;
  schoolSub?: string;
  weather?: string;
  memo1Name?: string;
  memo2Name?: string;
  memo3Name?: string;
  memo4Name?: string;
}

export interface PostDiaryApiForm {
  schoolOid: number | null;
  memberOid?: number | null;
  date: string;
  weather?: string;
  schoolSub?: string;
}

export const defaultPostDiaryApiForm: PostDiaryApiForm = {
  schoolOid: null,
  memberOid: null,
  date: '',
  weather: '',
  schoolSub: '',
};

export interface PostDiaryForm {
  diaryOid?: number | null;
  schoolOid?: number | null;
  memberOid?: number | null;
  date: string;
  weather?: string;
  schoolSub?: string;
  memo1?: string;
  memo2?: string;
  memo3?: string;
  memo4?: string;
  memo1Name?: string;
  memo2Name?: string;
  memo3Name?: string;
  memo4Name?: string;
}

export interface GetDiaryDiaryOidDailyReportApiForm {
  diaryOid: string | number;

  schoolOid: string;
  date: string;
  hasWorker?: string;
}

export const defaultGetDiaryDiaryOidDailyReportApiForm: GetDiaryDiaryOidDailyReportApiForm =
  {
    diaryOid: '',
    schoolOid: '',
    date: '',
    hasWorker: '',
  };
