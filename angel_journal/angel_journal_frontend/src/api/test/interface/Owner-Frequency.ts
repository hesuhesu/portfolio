export interface GetOwnerFrequencySearchApiForm {
  targets: string;
  gender: string;
  region?: string;
  regionKeyword?: string;
  startDate: string;
  endDate: string;
  useGender: boolean;
}

export const defaultGetOwnerFrequencySearchApiForm: GetOwnerFrequencySearchApiForm =
  {
    targets: '',
    gender: '',
    region: '',
    regionKeyword: '',
    startDate: '',
    endDate: '',
    useGender: false,
  };

export interface GetOwnerFrequencySearchForm {
  medicines?: GetOwnerFrequencySearchFormMedicines[];
  summary?: GetOwnerFrequencySearchFormSummary[];
  schoolCount?: number | null;
  maleStudentCount?: number | null;
  femaleStudentCount?: number | null;
  useGender?: boolean;
}

export interface GetOwnerFrequencyExcelDownloadApiForm {
  targets: string;
  gender: string;
  region?: string;
  regionKeyword?: string;
  startDate: string;
  endDate: string;
  useGender: boolean;
}

export const defaultGetOwnerFrequencyExcelDownloadApiForm: GetOwnerFrequencyExcelDownloadApiForm =
  {
    targets: '',
    gender: '',
    region: '',
    regionKeyword: '',
    startDate: '',
    endDate: '',
    useGender: false,
  };

export interface GetOwnerFrequencySearchFormMedicinesData {
  gender?: string;
  total?: number | null;
  m?: number | null;
  k?: number | null;
  e?: number | null;
  h?: number | null;
}

export interface GetOwnerFrequencySearchFormMedicines {
  drugName?: string;
  data?: GetOwnerFrequencySearchFormMedicinesData[];
}

export interface GetOwnerFrequencySearchFormSummary {
  gender?: string;
  total?: number | null;
  m?: number | null;
  k?: number | null;
  e?: number | null;
  h?: number | null;
}
