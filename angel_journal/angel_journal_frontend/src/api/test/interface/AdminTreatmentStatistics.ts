export interface GetOwnerTreatmentSearchApiForm {
  startDate: string;
  endDate: string;
  category?: string;
}

export const defaultGetOwnerTreatmentSearchApiForm: GetOwnerTreatmentSearchApiForm =
  {
    startDate: '',
    endDate: '',
    category: '',
  };

export interface GetOwnerTreatmentExcelDownloadApiForm {
  startDate: string;
  endDate: string;
  category?: string;
}

export const defaultGetOwnerTreatmentExcelDownloadApiForm: GetOwnerTreatmentExcelDownloadApiForm =
  {
    startDate: '',
    endDate: '',
    category: '',
  };
