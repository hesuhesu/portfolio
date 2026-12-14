export interface PutStatisticsAllManualInputApiForm {
  updateList: PutStatisticsAllManualInputApiFormUpdateList[];
}

export const defaultPutStatisticsAllManualInputApiForm: PutStatisticsAllManualInputApiForm =
  {
    updateList: [],
  };

export interface DeleteStatisticsAllManualInputApiForm {
  schoolOid?: number | null;
  schoolSub: string;
  startYearMonth: string;
  endYearMonth: string;
  genderIncluded: boolean;
  startYear?: string;
  startMonth?: string;
  endYear?: string;
  endMonth?: string;
}

export const defaultDeleteStatisticsAllManualInputApiForm: DeleteStatisticsAllManualInputApiForm =
  {
    schoolOid: null,
    schoolSub: '',
    startYearMonth: '',
    endYearMonth: '',
    genderIncluded: false,
    startYear: '',
    startMonth: '',
    endYear: '',
    endMonth: '',
  };

export interface GetStatisticsAllSearchApiForm {
  schoolOid?: string;
  schoolSub?: string;
  genderIncluded?: string;
  workerIncluded?: string;
  startYearMonth: string;
  endYearMonth: string;
}

export const defaultGetStatisticsAllSearchApiForm: GetStatisticsAllSearchApiForm =
  {
    schoolOid: '',
    schoolSub: '',
    genderIncluded: '',
    workerIncluded: '',
    startYearMonth: '',
    endYearMonth: '',
  };

export interface GetStatisticsAllSearchForm {
  categories?: GetStatisticsAllSearchFormCategories[];
  rows?: GetStatisticsAllSearchFormRows[];
  categoryChart?: GetStatisticsAllSearchFormCategoryChart;
  symptomCharts?: GetStatisticsAllSearchFormSymptomCharts;
  monthlyCategoryCharts?: GetStatisticsAllSearchFormMonthlyCategoryCharts[];
  monthlySymptomCharts?: GetStatisticsAllSearchFormMonthlySymptomCharts;
  rowSummary?: any[];
  symptomDetailRank?: GetStatisticsAllSearchFormSymptomDetailRank[];
  useGender?: boolean;
}

export interface GetStatisticsAllExcelDownloadApiForm {
  schoolOid?: string;
  schoolSub?: string;
  genderIncluded?: string;
  workerIncluded?: string;
  startYearMonth: string;
  endYearMonth: string;
}

export const defaultGetStatisticsAllExcelDownloadApiForm: GetStatisticsAllExcelDownloadApiForm =
  {
    schoolOid: '',
    schoolSub: '',
    genderIncluded: '',
    workerIncluded: '',
    startYearMonth: '',
    endYearMonth: '',
  };

export interface PutStatisticsAllManualInputApiFormUpdateList {
  schoolOid: number | null;
  schoolSub: string;
  year: string;
  month: string;
  gender?: string;
  sympCatcode: string;
  statCnt: number | null;
}

export interface GetStatisticsAllSearchFormCategories {
  categoryCode?: string;
  categoryName?: string;
}

export interface GetStatisticsAllSearchFormRowsCounts {}

export interface GetStatisticsAllSearchFormRows {
  schoolOid?: number | null;
  schoolSub?: string;
  year?: string;
  month?: string;
  gender?: string;
  total?: number | null;
  rowKey?: string;
  rowLabel?: string;
  counts?: GetStatisticsAllSearchFormRowsCounts;
}

export interface GetStatisticsAllSearchFormCategoryChart {}

export interface GetStatisticsAllSearchFormSymptomCharts {}

export interface GetStatisticsAllSearchFormMonthlyCategoryChartsCounts {}

export interface GetStatisticsAllSearchFormMonthlyCategoryCharts {
  year?: string;
  month?: string;
  counts?: GetStatisticsAllSearchFormMonthlyCategoryChartsCounts;
}

export interface GetStatisticsAllSearchFormMonthlySymptomCharts {}

export interface GetStatisticsAllSearchFormSymptomDetailRankList {
  symptom?: string;
  cnt?: number | null;
}

export interface GetStatisticsAllSearchFormSymptomDetailRank {
  symptomCategoryCode?: string;
  symptomCategoryName?: string;
  list?: GetStatisticsAllSearchFormSymptomDetailRankList[];
}
