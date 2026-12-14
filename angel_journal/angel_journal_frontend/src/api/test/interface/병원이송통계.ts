export interface GetStatisticsHospitalSearchApiForm {
  schoolOid: string;
  schoolSub?: string;
  genderIncluded?: string;
  aggregationBasis: string;
  startDate: string;
  endDate: string;
  gender?: string;
  includeWorker?: string;
  transferType?: string;
}

export const defaultGetStatisticsHospitalSearchApiForm: GetStatisticsHospitalSearchApiForm =
  {
    schoolOid: '',
    schoolSub: '',
    genderIncluded: '',
    aggregationBasis: '',
    startDate: '',
    endDate: '',
    gender: '',
    includeWorker: '',
    transferType: '',
  };

export interface GetStatisticsHospitalSearchForm {
  categories?: GetStatisticsHospitalSearchFormCategories[];
  rows?: GetStatisticsHospitalSearchFormRows[];
  rowSummary?: any[];
}

export interface GetStatisticsHospitalExcelDownloadApiForm {
  schoolOid: string;
  schoolSub?: string;
  aggregationBasis: string;
  startDate: string;
  endDate: string;
  genderIncluded?: string;
  gender?: string;
  includeWorker?: string;
  transferType?: string;
}

export const defaultGetStatisticsHospitalExcelDownloadApiForm: GetStatisticsHospitalExcelDownloadApiForm =
  {
    schoolOid: '',
    schoolSub: '',
    aggregationBasis: '',
    startDate: '',
    endDate: '',
    genderIncluded: '',
    gender: '',
    includeWorker: '',
    transferType: '',
  };

export interface GetStatisticsHospitalSearchFormCategories {
  reasonCode?: string;
  reasonName?: string;
}

export interface GetStatisticsHospitalSearchFormRowsCounts {}

export interface GetStatisticsHospitalSearchFormRows {
  rowKey?: string;
  rowLabel?: string;
  total?: number | null;
  description?: string;
  counts?: GetStatisticsHospitalSearchFormRowsCounts;
}
