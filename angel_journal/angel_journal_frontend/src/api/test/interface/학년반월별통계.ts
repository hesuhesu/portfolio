
export interface GetStatisticsGradeSearchApiForm {


  schoolOid: string;
  schoolSub?: string;
  aggregationBasis: string;
  startDate: string;
  endDate: string;
  genderIncluded?: string;
  genderFilter?: string;
  workerInclude?: string;


}

export const defaultGetStatisticsGradeSearchApiForm: GetStatisticsGradeSearchApiForm = {
  schoolOid: '',
  schoolSub: '',
  aggregationBasis: '',
  startDate: '',
  endDate: '',
  genderIncluded: '',
  genderFilter: '',
  workerInclude: ''
}

export interface GetStatisticsGradeSearchForm {
  categories?: GetStatisticsGradeSearchFormCategories[];
  rows?: GetStatisticsGradeSearchFormRows[];
  categoryChart?: GetStatisticsGradeSearchFormCategoryChart;
  symptomCharts?: GetStatisticsGradeSearchFormSymptomCharts;
  monthlyCategoryCharts?: GetStatisticsGradeSearchFormMonthlyCategoryCharts[];
  monthlySymptomCharts?: GetStatisticsGradeSearchFormMonthlySymptomCharts;
  rowSummary?: any[];
  aggregationBasis?: string;
  symptomDetailRank?: GetStatisticsGradeSearchFormSymptomDetailRank[];
}

export interface GetStatisticsGradeExcelDownloadApiForm {


  schoolOid: string;
  schoolSub?: string;
  aggregationBasis: string;
  startDate: string;
  endDate: string;
  genderIncluded?: string;
  genderFilter?: string;
  workerInclude?: string;


}

export const defaultGetStatisticsGradeExcelDownloadApiForm: GetStatisticsGradeExcelDownloadApiForm = {
  schoolOid: '',
  schoolSub: '',
  aggregationBasis: '',
  startDate: '',
  endDate: '',
  genderIncluded: '',
  genderFilter: '',
  workerInclude: ''
}


export interface GetStatisticsGradeSearchFormCategories {
  categoryCode?: string;
  categoryName?: string;
}


export interface GetStatisticsGradeSearchFormRowsCounts {

}


export interface GetStatisticsGradeSearchFormRows {
  rowKey?: string;
  rowLabel?: string;
  total?: number | null;
  description?: string;
  counts?: GetStatisticsGradeSearchFormRowsCounts;
}


export interface GetStatisticsGradeSearchFormCategoryChart {

}


export interface GetStatisticsGradeSearchFormSymptomCharts {

}


export interface GetStatisticsGradeSearchFormMonthlyCategoryChartsCounts {

}


export interface GetStatisticsGradeSearchFormMonthlyCategoryCharts {
  year?: string;
  month?: string;
  counts?: GetStatisticsGradeSearchFormMonthlyCategoryChartsCounts;
}


export interface GetStatisticsGradeSearchFormMonthlySymptomCharts {

}


export interface GetStatisticsGradeSearchFormSymptomDetailRankList {
  symptom?: string;
  cnt?: number | null;
}


export interface GetStatisticsGradeSearchFormSymptomDetailRank {
  symptomCategoryCode?: string;
  symptomCategoryName?: string;
  list?: GetStatisticsGradeSearchFormSymptomDetailRankList[];
}
