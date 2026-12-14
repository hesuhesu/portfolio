export interface GetStatisticsEventApiForm {
  req: {
    schoolOid?: number | null;
    schoolSub?: string;
    startDate: string;
    endDate: string;
    keyword?: string;
  };
}

export const defaultGetStatisticsEventApiForm: GetStatisticsEventApiForm = {
  req: {
    schoolOid: null,
    schoolSub: '',
    startDate: '',
    endDate: '',
    keyword: '',
  },
};

export interface GetStatisticsEventExcelDownloadApiForm {
  schoolOid?: string;
  schoolSub?: string;
  startDate: string;
  endDate: string;
  keyword?: string;
}

export const defaultGetStatisticsEventExcelDownloadApiForm: GetStatisticsEventExcelDownloadApiForm =
  {
    schoolOid: '',
    schoolSub: '',
    startDate: '',
    endDate: '',
    keyword: '',
  };
