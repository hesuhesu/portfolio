
export interface GetStatisticsCategorySearchApiForm {


  schoolOid: string;
  schoolSub?: string;
  genderIncluded?: string;
  aggregationBasis: string;
  startDate: string;
  endDate: string;
  genderRange?: string;
  symptomCategoryCode?: string;
  symptomList?: string;


}

export const defaultGetStatisticsCategorySearchApiForm: GetStatisticsCategorySearchApiForm = {
  schoolOid: '',
  schoolSub: '',
  genderIncluded: '',
  aggregationBasis: '',
  startDate: '',
  endDate: '',
  genderRange: '',
  symptomCategoryCode: '',
  symptomList: ''
}

export interface GetStatisticsCategorySearchForm {
  categories?: GetStatisticsCategorySearchFormCategories[];
  rows?: GetStatisticsCategorySearchFormRows[];
  rowSummary?: GetStatisticsCategorySearchFormRowSummary;
  genderRange?: string;
}

export interface GetStatisticsCategoryExcelDownloadApiForm {


  schoolOid: string;
  schoolSub?: string;
  genderIncluded?: string;
  aggregationBasis: string;
  startDate: string;
  endDate: string;
  genderRange?: string;
  symptomCategoryCode?: string;
  symptomList?: string;


}

export const defaultGetStatisticsCategoryExcelDownloadApiForm: GetStatisticsCategoryExcelDownloadApiForm = {
  schoolOid: '',
  schoolSub: '',
  genderIncluded: '',
  aggregationBasis: '',
  startDate: '',
  endDate: '',
  genderRange: '',
  symptomCategoryCode: '',
  symptomList: ''
}


export interface GetStatisticsCategorySearchFormCategories {
  categoryCode?: string;
  categoryName?: string;
}


export interface GetStatisticsCategorySearchFormRows {
  female?: number | null;
  male?: number | null;
  rowKey?: string;
  rowLabel?: string;
  total?: number | null;
  grade?: string;
}


export interface GetStatisticsCategorySearchFormRowSummary {
  rowKey?: string;
  rowLabel?: string;
  male?: number | null;
  female?: number | null;
  total?: number | null;
}
