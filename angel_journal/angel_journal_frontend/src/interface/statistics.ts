import dayjs from 'dayjs';

function getCurrentSemesterStart() {
  const today = dayjs();
  const year = today.year();

  // 1~2월 → 작년 3월 1일
  if (today.month() <= 1) {
    return dayjs(`${year - 1}-03-01`).format('YYYY-MM-DD');
  }

  // 3~12월 → 올해 3월 1일
  return dayjs(`${year}-03-01`).format('YYYY-MM-DD');
}

// 통계 데이터 수기입력 삭제 [요청]
export interface DeleteStatisticsAllManualInputApiForm {
  schoolOid: number | null;
  startYearMonth: string;
  endYearMonth: string;
  genderIncluded: string;
  startMonth?: string;
  endMonth?: string;
  endYear?: string;
  startYear?: string;
}

// 전체 계통 통계 검색 [요청]
export interface GetStatisticsAllSearchApiForm {
  schoolOid: number | null;
  schoolSub: string;
  genderIncluded: string;
  workerIncluded: string;
  externalStudentIncluded: string;
  externalPersonIncluded: string;
  startYearMonth: string;
  endYearMonth: string;
  date: number;
}
export const defaultGetStatisticsAllSearchApiForm: GetStatisticsAllSearchApiForm =
  {
    schoolOid: null,
    schoolSub: '',
    genderIncluded: 'true',
    workerIncluded: 'true',
    externalStudentIncluded: 'false',
    externalPersonIncluded: 'false',
    startYearMonth: getCurrentSemesterStart(),
    endYearMonth: dayjs().format('YYYYMM'),
    date: Date.now(),
  };

export interface GetSymptomDetailRankListForm {
  symptom: string;
  cnt: number;
}

export interface GetSymptomDetailRankForm {
  symptomCategoryCode: string;
  symptomCategoryName: string;
  list: GetSymptomDetailRankListForm[];
}

// 전체 계통 통계 검색 [응답]
export interface GetStatisticsAllSearchForm {
  categories: GetStatisticsAllSearchFormCategory[];
  rows: GetStatisticsAllSearchFormRows[];
  categoryChart: GetStatisticsAllSearchFormCategoryChart;
  symptomCharts: GetStatisticsAllSearchFormSymptomCharts;
  monthlyCategoryCharts: GetStatisticsAllSearchFormMonthlyCategoryChartItem[];
  monthlySymptomCharts: GetStatisticsAllSearchFormMonthlySymptomCharts;
  rowSummary: GetStatisticsAllSearchFormRowSummary[];
  useGender: boolean;
  symptomDetailRank: GetSymptomDetailRankForm[];
}
export interface GetStatisticsAllSearchFormCategory {
  categoryCode: string;
  categoryName: string;
}
export interface GetStatisticsAllSearchFormRows {
  schoolOid: number;
  schoolSub: string;
  year: string;
  month: string;
  gender: string;
  total: number;
  rowKey: string;
  rowLabel: string;
  [key: string]: any;
}
export type RowCounts = Record<string, RowCountItem>;

/** row 내부 counts 개별 항목 */
export interface RowCountItem {
  count: number;
  isManualInput: boolean;
  manualInput: number;
  total: number;
}
export type GetStatisticsAllSearchFormCategoryChart = Record<string, number>;
export type GetStatisticsAllSearchFormSymptomCharts = Record<
  string,
  Record<string, number>
>;
export interface GetStatisticsAllSearchFormMonthlyCategoryChartItem {
  year: string;
  month: string;
  counts: Record<string, number>;
}
export interface GetStatisticsAllSearchFormMonthlySymptomChartItem {
  year: string;
  month: string;
  counts: Record<string, number>;
}
export type GetStatisticsAllSearchFormMonthlySymptomCharts = Record<
  string,
  GetStatisticsAllSearchFormMonthlySymptomChartItem[]
>;
export interface GetStatisticsAllSearchFormRowSummary {
  schoolOid: number;
  schoolSub: string;
  year: string;
  month: string;
  gender: string;
  total: number;
  rowKey: string;
  rowLabel: string;
  [key: string]: any;
}

// 통계 데이터 수기입력 수정 [요청]
export interface PutStatisticsAllManualInputApiForm {
  updateList: PutStatisticsAllManualInputApiFormUpdateList[];
}
export interface PutStatisticsAllManualInputApiFormUpdateList {
  schoolOid: number | null;
  schoolSub: string;
  year: string;
  month: string;
  gender: string;
  sympCatcode: string;
  statCnt: number;
}
export const defaultPutStatisticsAllManualInputApiForm: PutStatisticsAllManualInputApiForm =
  {
    updateList: [],
  };

// 대기 현황 조회 [요청]
export interface GetStatisticsWaitSearchApiForm {
  schoolOid: number | null;
  startDate: string;
  endDate: string;
  date: number;
}
export const defaultGetStatisticsWaitSearchApiForm: GetStatisticsWaitSearchApiForm =
  {
    schoolOid: null,
    startDate: dayjs().startOf('month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    date: Date.now(),
  };
// 대기 현황 조회 [응답]
export interface GetStatisticsWaitSearchForm {
  oid: number;
  일시: string;
  학년반: string;
  번호: string;
  이름: string;
  성별: string;
  진행상태: string;
  대상: string;
  요보호: string;
  특수: string;
}

// 병원 이송 통계 조회 [요청]
export interface GetStatisticsHospitalSearchApiForm {
  schoolOid: number | null;
  schoolSub: string;
  genderIncluded: string;
  aggregationBasis: string;
  startDate: string;
  endDate: string;
  gender?: string;
  includeWorker: string;
  externalStudentIncluded: string;
  externalPersonIncluded: string;
  transferType: string;
  date: number;
}
export const defaultGetStatisticsHospitalSearchApiForm: GetStatisticsHospitalSearchApiForm =
  {
    schoolOid: null,
    schoolSub: '',
    genderIncluded: 'true',
    aggregationBasis: 'GRADE',
    startDate: getCurrentSemesterStart(),
    endDate: dayjs().format('YYYY-MM-DD'),
    gender: 'ALL', // 고정
    includeWorker: '',
    externalStudentIncluded: 'false',
    externalPersonIncluded: 'false',
    transferType: '',
    date: Date.now(),
  };

// 병원 이송 통계 조회 [응답]
export interface GetStatisticsHospitalSearchForm {
  categories: GetStatisticsHospitalSearchFormCategories[];
  rows: GetStatisticsHospitalSearchFormRows[];
  rowSummary: [
    {
      rowKey: string;
      rowLabel: string;
      total: number;
      description: string;
      counts: {
        additionalProp1: number;
        additionalProp2: number;
        additionalProp3: number;
      };
    },
  ];
}
export interface GetStatisticsHospitalSearchFormCategories {
  reasonCode: string;
  reasonName: string;
}
export interface GetStatisticsHospitalSearchFormRows {
  rowKey: string;
  rowLabel: string;
  total: number;
  description: string;
  counts: {
    additionalProp1: number;
    additionalProp2: number;
    additionalProp3: number;
  };
}
export interface GetStatisticsHospitalSearchFormRowSummary {
  rowKey: string;
  rowLabel: string;
  total: number;
  description: string;
  counts: {
    additionalProp1: number;
    additionalProp2: number;
    additionalProp3: number;
  };
}

// 행사 통계 조회 [요청]
export interface GetStatisticsEventApiForm {
  schoolOid: number | null;
  schoolSub: string;
  startDate: string;
  endDate: string;
  keyword: string | null;
  date: number;
}
export const defaultGetStatisticsEventApiForm: GetStatisticsEventApiForm = {
  schoolOid: null,
  schoolSub: '',
  startDate: dayjs().startOf('month').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
  keyword: null,
  date: Date.now(),
};

// 행사 통계 조회 [응답]
export interface GetStatisticsEventForm {
  events: GetStatisticsEventFormEvents[];
}
export interface GetStatisticsEventFormEvents {
  date: string;
  schoolEvent: string;
  healthEvent: string;
}

// 증상 계통별 통계 조회 [요청]
export interface GetStatisticsCategorySearchApiForm {
  schoolOid: number | null;
  schoolSub: string;
  genderIncluded: string;
  externalStudentIncluded: string;
  externalPersonIncluded: string;
  aggregationBasis: string;
  startDate: string; // YYYYMMDD
  endDate: string; // YYYYMMDD
  selectedSymptoms: GetStatisticsCategorySearchApiFormSelectedSymptoms[] | null;
  genderRange: 'ALL' | 'M' | 'F';
  symptomCategoryCode: string | null;
  symptomList: string | null;
  date: number;
}
export interface GetStatisticsCategorySearchApiFormSelectedSymptoms {
  commcodeOid: number;
  oid: number;
  schoolOid: number;
  symptomCategoryCode: string;
  symptomCategoryCodeName: string;
  symptom: string;
}
export const defaultGetStatisticsCategorySearchApiForm: GetStatisticsCategorySearchApiForm =
  {
    schoolOid: null,
    schoolSub: '',
    genderIncluded: 'true',
    externalStudentIncluded: 'false',
    externalPersonIncluded: 'false',
    aggregationBasis: 'GRADE',
    startDate: getCurrentSemesterStart(),
    endDate: dayjs().format('YYYY-MM-DD'),
    selectedSymptoms: [],
    genderRange: 'ALL',
    symptomCategoryCode: null,
    symptomList: null,
    date: Date.now(),
  };
// 증상 계통별 통계 조회 [응답]
export interface GetStatisticsCategorySearchForm {
  categories: GetStatisticsCategorySearchFormCategories[];
  rows: GetStatisticsCategorySearchFormRows[];
  rowSummary: GetStatisticsCategorySearchFormRowSummary;
  genderRange: 'ALL' | 'M' | 'F';
}
export interface GetStatisticsCategorySearchFormCategories {
  categoryCode: string;
  categoryName: string;
}
export interface GetStatisticsCategorySearchFormRows {
  rowKey: string;
  rowLabel: string;
  male: number;
  female: number;
  total: number;
}
export interface GetStatisticsCategorySearchFormRowSummary {
  rowKey: string;
  rowLabel: string;
  male: number;
  female: number;
  total: number;
}

// 학년/반/월별 통계 조회 [요청]
export interface GetStatisticsGradeSearchApiForm {
  schoolOid: number | null;
  schoolSub: string;
  aggregationBasis: string;
  startDate: string; // YYYYMMDD
  endDate: string; // YYYYMMDD
  genderIncluded: string;
  genderFilter: string;
  workerInclude: string;
  externalStudentIncluded: string;
  externalPersonIncluded: string;
  date: number;
}
export const defaultGetStatisticsGradeSearchApiForm: GetStatisticsGradeSearchApiForm =
  {
    schoolOid: null,
    schoolSub: '',
    aggregationBasis: 'GRADE',
    startDate: getCurrentSemesterStart(),
    endDate: dayjs().format('YYYY-MM-DD'),
    genderIncluded: 'false',
    genderFilter: '',
    workerInclude: '',
    externalStudentIncluded: 'false',
    externalPersonIncluded: 'false',
    date: Date.now(),
  };

// 학년/반/월별 통계 조회 [응답]
export interface GetStatisticsGradeSearchForm {
  categories: GetStatisticsGradeSearchFormCategories[];
  categoryChart: GetStatisticsGradeSearchFormCategoryChart;
  symptomCharts: GetStatisticsGradeSearchFormSymptomCharts;
  rows: GetStatisticsGradeSearchFormRows[];
  monthlyCategoryCharts: GetStatisticsGradeSearchFormMonthlyCategoryCharts[];
  monthlySymptomCharts: Record<
    string,
    GetStatisticsGradeSearchFormMonthlySymptomCharts[]
  >;
  rowSummary: GetStatisticsGradeSearchFormRowSummary[];
  aggregationBasis: 'GRADE' | 'CLASS' | 'MONTH';
  symptomDetailRank: GetSymptomDetailRankForm[];
}
export type GetStatisticsGradeSearchFormCategoryChart = Record<string, number>;
export type GetStatisticsGradeSearchFormSymptomCharts = Record<
  string,
  Record<string, number>
>;
export interface GetStatisticsGradeSearchFormCategories {
  categoryCode: string;
  categoryName: string;
}
export interface GetStatisticsGradeSearchFormRows {
  rowKey: string;
  rowLabel: string;
  total: number;
  description: string;
  counts: GetStatisticsGradeSearchFormCategoryChart; // { [categoryCode]: number }
}

/** 월별 카테고리 차트 */
export interface GetStatisticsGradeSearchFormMonthlyCategoryCharts {
  year: string;
  month: string;
  counts: GetStatisticsGradeSearchFormCategoryChart;
}

/** 월별 증상 차트 */
export interface GetStatisticsGradeSearchFormMonthlySymptomCharts {
  year: string;
  month: string;
  counts: GetStatisticsGradeSearchFormCategoryChart;
}

/** Row Summary 단일 구조 */
export interface GetStatisticsGradeSearchFormRowSummary {
  rowKey: string;
  rowLabel: string;
  total: number;
  description: string;
  counts: GetStatisticsGradeSearchFormCategoryChart;
}
