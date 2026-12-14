export interface GetOwnerMedicineSearchApiForm {
  targets: string;
  gender: string;
  medicineOid?: string;
  region?: string;
  regionKeyword?: string;
  startDate: string;
  endDate: string;
  useGender: boolean;
}

export const defaultGetOwnerMedicineSearchApiForm: GetOwnerMedicineSearchApiForm =
  {
    targets: '',
    gender: '',
    medicineOid: '',
    region: '',
    regionKeyword: '',
    startDate: '',
    endDate: '',
    useGender: false,
  };

export interface GetOwnerMedicineSearchForm {
  data?: GetOwnerMedicineSearchFormData[];
  summary?: GetOwnerMedicineSearchFormSummary[];
  schoolCount?: number | null;
  maleStudentCount?: number | null;
  femaleStudentCount?: number | null;
  useGender?: boolean;
}

export interface GetOwnerMedicineExcelDownloadApiForm {
  targets: string;
  gender: string;
  medicineOid?: string;
  region?: string;
  regionKeyword?: string;
  startDate: string;
  endDate: string;
  useGender: boolean;
}

export const defaultGetOwnerMedicineExcelDownloadApiForm: GetOwnerMedicineExcelDownloadApiForm =
  {
    targets: '',
    gender: '',
    medicineOid: '',
    region: '',
    regionKeyword: '',
    startDate: '',
    endDate: '',
    useGender: false,
  };

export interface GetOwnerMedicineSearchFormDataData {
  gender?: string;
  studentCount?: number | null;
  usageCount?: number | null;
}

export interface GetOwnerMedicineSearchFormData {
  targetType?: string;
  data?: GetOwnerMedicineSearchFormDataData[];
}

export interface GetOwnerMedicineSearchFormSummary {
  gender?: string;
  studentCount?: number | null;
  usageCount?: number | null;
}
