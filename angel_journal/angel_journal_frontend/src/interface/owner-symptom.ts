import dayjs from 'dayjs';

// 증상 Top 10 조회 - 특정 학교급 + 특정 카테고리 [요청]
export interface GetOwnerSymptomTop10ByTargetCategoryApiForm {
  targetType: string; // 학교급
  sympCatcode: string; // 증상 카테고리 코드
  startDate: string; // 시작일
  endDate: string; // 종료일
  region: string; // 지역
  regionKeyword: string; // 지역 키워드
  useGender: string; // 성별
}
export const defaultGetOwnerSymptomTop10ByTargetCategoryApiForm: GetOwnerSymptomTop10ByTargetCategoryApiForm =
  {
    targetType: '',
    sympCatcode: '',
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    region: '',
    regionKeyword: '',
    useGender: 'true',
  };
// 증상 Top 10 조회 - 특정 학교급 + 특정 카테고리 [응답]
export interface GetOwnerSymptomTop10ByTargetCategoryForm {
  symptomName: string;
  count: number;
  ratio: number;
}

// 증상 Top 10 조회 - 특정 지역 [요청]
export interface GetOwnerSymptomTop10ByRegionApiForm {
  region: string; // 지역
  regionKeyword: string; // 지역 키워드
  useGender: string;
  startDate: string; // 시작일
  endDate: string; // 종료일
  sympCatcode: string; // 증상 카테고리 코드
  targets: string; // 학교급
}
export const defaultGetOwnerSymptomTop10ByRegionApiForm: GetOwnerSymptomTop10ByRegionApiForm =
  {
    region: '',
    regionKeyword: '',
    useGender: 'true',
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    sympCatcode: '',
    targets: '',
  };
// 증상 Top 10 조회 - 특정 지역 [응답]
export interface GetOwnerSymptomTop10ByRegionForm {
  symptomName: string;
  count: number;
  ratio: number;
}

// 증상 Top 10 조회 - 전체 학교급 + 특정 카테고리 [요청]
export interface GetOwnerSymptomTop10ByCategoryApiForm {
  sympCatcode: string; // 증상 카테고리 코드
  targets: string; // 학교급
  startDate: string; // 시작일
  endDate: string; // 종료일
  region: string; // 지역
  regionKeyword: string; // 지역 키워드
  useGender: string; // 성별
}
export const defaultGetOwnerSymptomTop10ByCategoryApiForm: GetOwnerSymptomTop10ByCategoryApiForm =
  {
    sympCatcode: '',
    targets: '',
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    region: '',
    regionKeyword: '',
    useGender: 'true',
  };
// 증상 Top 10 조회 - 전체 학교급 + 특정 카테고리 [응답]
export interface GetOwnerSymptomTop10ByCategoryForm {
  symptomName: string;
  count: number;
  ratio: number;
}

// 증상별 이용현황 조회 [요청]
export interface GetOwnerSymptomSearchApiForm {
  startDate: string; // 시작일
  endDate: string; // 종료일
  region: string; // 지역
  regionKeyword: string; // 지역 키워드
  useGender: string; // 성별
}
export const defaultGetOwnerSymptomSearchApiForm: GetOwnerSymptomSearchApiForm =
  {
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    region: '',
    regionKeyword: '',
    useGender: 'true',
  };
// 증상별 이용현황 조회 [응답]
export interface GetOwnerSymptomSearchForm {
  byTarget: GetOwnerSymptomSearchFormByTarget[];
  byTargetSummary: GetOwnerSymptomSearchFormByTargetSummary;
  byRegion: GetOwnerSymptomSearchFormByRegion[];
  byRegionSummary: GetOwnerSymptomSearchFormByRegionSummary;
  schoolCount: number;
  maleStudentCount: number;
  femaleStudentCount: number;
}
export interface GetOwnerSymptomSearchFormByTarget {
  targetType: string;
  gender: string;
  visitorCount: number;
  totalCount: number;
  symptoms: GetOwnerSymptomSearchFormByTargetSymptoms[];
}
export interface GetOwnerSymptomSearchFormByTargetSymptoms {
  code: string;
  name: string;
  count: number;
  ratio: number;
  regionRatio: number;
}
export interface GetOwnerSymptomSearchFormByTargetSummary {
  targetType: string;
  gender: string;
  visitorCount: number;
  totalCount: number;
  symptoms: GetOwnerSymptomSearchFormByTargetSummarySymptoms[];
}
export interface GetOwnerSymptomSearchFormByTargetSummarySymptoms {
  code: string;
  name: string;
  count: number;
  ratio: number;
  regionRatio: number;
}
export interface GetOwnerSymptomSearchFormByRegion {
  region: string;
  gender: string;
  visitorCount: number;
  totalCount: number;
  symptoms: GetOwnerSymptomSearchFormByRegionSymptoms[];
}
export interface GetOwnerSymptomSearchFormByRegionSymptoms {
  code: string;
  name: string;
  count: number;
  ratio: number;
  regionRatio: number;
}
export interface GetOwnerSymptomSearchFormByRegionSummary {
  region: string;
  gender: string;
  visitorCount: number;
  totalCount: number;
  symptoms: GetOwnerSymptomSearchFormByRegionSummarySymptoms[];
}
export interface GetOwnerSymptomSearchFormByRegionSummarySymptoms {
  code: string;
  name: string;
  count: number;
  ratio: number;
  regionRatio: number;
}

// 증상별 이용현황 엑셀 다운로드 [요청]
export interface GetOwnerSymptomExcelDownloadApiForm {
  startDate: string; // 시작일
  endDate: string; // 종료일
  region: string; // 지역
  regionKeyword: string; // 지역 키워드
  useGender: string; // 성별
}
export const defaultGetOwnerSymptomExcelDownloadApiForm: GetOwnerSymptomExcelDownloadApiForm =
  {
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    region: '',
    regionKeyword: '',
    useGender: 'true',
  };
