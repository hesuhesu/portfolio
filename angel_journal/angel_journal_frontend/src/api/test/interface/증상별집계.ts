export interface GetOwnerSymptomTop10ByTargetCategoryApiForm {
  targetType: string;
  sympCatcode: string;
  startDate: string;
  endDate: string;
  region?: string;
  regionKeyword?: string;
  useGender?: string;
}

export const defaultGetOwnerSymptomTop10ByTargetCategoryApiForm: GetOwnerSymptomTop10ByTargetCategoryApiForm =
  {
    targetType: '',
    sympCatcode: '',
    startDate: '',
    endDate: '',
    region: '',
    regionKeyword: '',
    useGender: '',
  };

export interface GetOwnerSymptomTop10ByTargetCategoryExcelDownloadApiForm {
  targetType: string;
  sympCatcode: string;
  startDate: string;
  endDate: string;
  region?: string;
  regionKeyword?: string;
  useGender?: string;
}

export const defaultGetOwnerSymptomTop10ByTargetCategoryExcelDownloadApiForm: GetOwnerSymptomTop10ByTargetCategoryExcelDownloadApiForm =
  {
    targetType: '',
    sympCatcode: '',
    startDate: '',
    endDate: '',
    region: '',
    regionKeyword: '',
    useGender: '',
  };

export interface GetOwnerSymptomTop10ByRegionApiForm {
  region: string;
  startDate: string;
  endDate: string;
  sympCatcode?: string;
  targets?: string;
  regionKeyword?: string;
  useGender?: string;
}

export const defaultGetOwnerSymptomTop10ByRegionApiForm: GetOwnerSymptomTop10ByRegionApiForm =
  {
    region: '',
    startDate: '',
    endDate: '',
    sympCatcode: '',
    targets: '',
    regionKeyword: '',
    useGender: '',
  };

export interface GetOwnerSymptomTop10ByRegionExcelDownloadApiForm {
  region: string;
  startDate: string;
  endDate: string;
  sympCatcode?: string;
  targets?: string;
  regionKeyword?: string;
  useGender?: string;
}

export const defaultGetOwnerSymptomTop10ByRegionExcelDownloadApiForm: GetOwnerSymptomTop10ByRegionExcelDownloadApiForm =
  {
    region: '',
    startDate: '',
    endDate: '',
    sympCatcode: '',
    targets: '',
    regionKeyword: '',
    useGender: '',
  };

export interface GetOwnerSymptomTop10ByCategoryApiForm {
  sympCatcode: string;
  targets?: string;
  startDate: string;
  endDate: string;
  region?: string;
  regionKeyword?: string;
  useGender?: string;
}

export const defaultGetOwnerSymptomTop10ByCategoryApiForm: GetOwnerSymptomTop10ByCategoryApiForm =
  {
    sympCatcode: '',
    targets: '',
    startDate: '',
    endDate: '',
    region: '',
    regionKeyword: '',
    useGender: '',
  };

export interface GetOwnerSymptomSearchApiForm {
  useGender?: string;
  startDate: string;
  endDate: string;
  region?: string;
  regionKeyword?: string;
}

export const defaultGetOwnerSymptomSearchApiForm: GetOwnerSymptomSearchApiForm =
  {
    useGender: '',
    startDate: '',
    endDate: '',
    region: '',
    regionKeyword: '',
  };

export interface GetOwnerSymptomSearchForm {
  byTarget?: GetOwnerSymptomSearchFormByTarget[];
  byTargetSummary?: GetOwnerSymptomSearchFormByTargetSummary;
  byRegion?: GetOwnerSymptomSearchFormByRegion[];
  byRegionSummary?: GetOwnerSymptomSearchFormByRegionSummary;
  schoolCount?: number | null;
  maleStudentCount?: number | null;
  femaleStudentCount?: number | null;
}

export interface GetOwnerSymptomExcelDownloadApiForm {
  useGender?: string;
  startDate: string;
  endDate: string;
  region?: string;
  regionKeyword?: string;
}

export const defaultGetOwnerSymptomExcelDownloadApiForm: GetOwnerSymptomExcelDownloadApiForm =
  {
    useGender: '',
    startDate: '',
    endDate: '',
    region: '',
    regionKeyword: '',
  };

export interface GetOwnerSymptomSearchFormByTargetSymptoms {
  code?: string;
  name?: string;
  count?: number | null;
  ratio?: number | null;
  regionRatio?: number | null;
}

export interface GetOwnerSymptomSearchFormByTarget {
  targetType?: string;
  gender?: string;
  visitorCount?: number | null;
  totalCount?: number | null;
  symptoms?: GetOwnerSymptomSearchFormByTargetSymptoms[];
}

export interface GetOwnerSymptomSearchFormByTargetSummarySymptoms {
  code?: string;
  name?: string;
  count?: number | null;
  ratio?: number | null;
  regionRatio?: number | null;
}

export interface GetOwnerSymptomSearchFormByTargetSummary {
  targetType?: string;
  gender?: string;
  visitorCount?: number | null;
  totalCount?: number | null;
  symptoms?: GetOwnerSymptomSearchFormByTargetSummarySymptoms[];
}

export interface GetOwnerSymptomSearchFormByRegion {
  region?: string;
  gender?: string;
  visitorCount?: number | null;
  totalCount?: number | null;
  symptoms?: any[];
}

export interface GetOwnerSymptomSearchFormByRegionSummary {
  region?: string;
  gender?: string;
  visitorCount?: number | null;
  totalCount?: number | null;
  symptoms?: any[];
}
