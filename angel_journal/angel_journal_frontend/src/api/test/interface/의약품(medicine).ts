export interface GetMedicineApiForm {
  schoolOid: number | null;
}

export const defaultGetMedicineApiForm: GetMedicineApiForm = {
  schoolOid: null,
};

export interface PostMedicineApiForm {
  schoolOid: number | null;
  bang1004ItemOid: string;
  abbrName: string;
  usingAmount?: number | null;
  unit: string;
  expireDate1?: string;
  expireDate2?: string;
  symptomCategoryCodeList: string[];
}

export const defaultPostMedicineApiForm: PostMedicineApiForm = {
  schoolOid: null,
  bang1004ItemOid: '',
  abbrName: '',
  usingAmount: null,
  unit: '',
  expireDate1: '',
  expireDate2: '',
  symptomCategoryCodeList: [],
};

export interface PostMedicineForm {
  oid?: number | null;
  drugCode?: string;
  drugName?: string;
  abbrName?: string;
  qttyDose?: string;
  unitDose?: string;
  bang1004ItemOid?: string;
  url?: string;
  usage?: string;
  effect?: string;
  storeMethod?: string;
  maker?: string;
  type?: string;
  symptomCategoryList?: string[];
  symptomCategoryInfo?: PostMedicineFormSymptomCategoryInfo[];
  expireDate1?: string;
  expireDate2?: string;
  form?: string;
}

export interface DeleteMedicineApiForm {
  medicineOid: number | null[];
}

export const defaultDeleteMedicineApiForm: DeleteMedicineApiForm = {
  medicineOid: [],
};

export interface GetMedicineStockApiForm {
  type: string;
  keyword?: string;
  startDate?: string;
  endDate?: string;
  schoolOid: string;
}

export const defaultGetMedicineStockApiForm: GetMedicineStockApiForm = {
  type: '',
  keyword: '',
  startDate: '',
  endDate: '',
  schoolOid: '',
};

export interface PostMedicineStockApiForm {
  idx?: number | null;
  medicineOid: number | null;
  qtty: number | null;
  date: string;
  type: string;
  note?: string;
}

export const defaultPostMedicineStockApiForm: PostMedicineStockApiForm = {
  idx: null,
  medicineOid: null,
  qtty: null,
  date: '',
  type: '',
  note: '',
};

export interface PostMedicineStockForm {
  idx?: number | null;
  medicineOid?: number | null;
  type?: string;
  qtty?: number | null;
  date?: string;
  note?: string;
  registDt?: string;
  updateDt?: string;
  registMemoid?: number | null;
  updateMemoid?: number | null;
  dbsts?: string;
}

export interface DeleteMedicineStockApiForm {
  oid: number | null[];
}

export const defaultDeleteMedicineStockApiForm: DeleteMedicineStockApiForm = {
  oid: [],
};

export interface GetMedicineRequestApiForm {
  schoolOid?: number | null;
  limit?: string;
  pageNo?: string;
}

export const defaultGetMedicineRequestApiForm: GetMedicineRequestApiForm = {
  schoolOid: null,
  limit: '',
  pageNo: '',
};

export interface PostMedicineRequestApiForm {
  memberOid: number | null;
  company: string;
  name: string;
  packageUnit: string;
  note?: string;
  link?: string;
}

export const defaultPostMedicineRequestApiForm: PostMedicineRequestApiForm = {
  memberOid: null,
  company: '',
  name: '',
  packageUnit: '',
  note: '',
  link: '',
};

export interface PostMedicineRequestForm {
  oid?: number | null;
  state?: number | null;
}

export interface GetMedicineOidApiForm {
  oid: string | number;
}

export const defaultGetMedicineOidApiForm: GetMedicineOidApiForm = {
  oid: '',
};

export interface GetMedicineOidForm {
  oid?: number | null;
  drugCode?: string;
  drugName?: string;
  abbrName?: string;
  qttyDose?: string;
  unitDose?: string;
  bang1004ItemOid?: string;
  url?: string;
  usage?: string;
  effect?: string;
  storeMethod?: string;
  maker?: string;
  type?: string;
  symptomCategoryList?: string[];
  symptomCategoryInfo?: GetMedicineOidFormSymptomCategoryInfo[];
  expireDate1?: string;
  expireDate2?: string;
  form?: string;
}

export interface PatchMedicineOidApiForm {
  oid: string | number;

  abbrName: string;
  usingAmount: number | null;
  unit: string;
  expireDate1?: string;
  expireDate2?: string;
  symptomCategoryCodeList: string[];
}

export const defaultPatchMedicineOidApiForm: PatchMedicineOidApiForm = {
  oid: '',
  abbrName: '',
  usingAmount: null,
  unit: '',
  expireDate1: '',
  expireDate2: '',
  symptomCategoryCodeList: [],
};

export interface PatchMedicineOidForm {
  oid?: number | null;
  drugCode?: string;
  drugName?: string;
  abbrName?: string;
  qttyDose?: string;
  unitDose?: string;
  bang1004ItemOid?: string;
  url?: string;
  usage?: string;
  effect?: string;
  storeMethod?: string;
  maker?: string;
  type?: string;
  symptomCategoryList?: string[];
  symptomCategoryInfo?: PatchMedicineOidFormSymptomCategoryInfo[];
  expireDate1?: string;
  expireDate2?: string;
  form?: string;
}

export interface GetMedicineOidHistoryApiForm {
  oid: string | number;

  startDate?: string;
  endDate?: string;
}

export const defaultGetMedicineOidHistoryApiForm: GetMedicineOidHistoryApiForm =
  {
    oid: '',
    startDate: '',
    endDate: '',
  };

export interface GetMedicineStockExcelApiForm {
  type: string;
  keyword?: string;
  startDate?: string;
  endDate?: string;
  schoolOid: string;
}

export const defaultGetMedicineStockExcelApiForm: GetMedicineStockExcelApiForm =
  {
    type: '',
    keyword: '',
    startDate: '',
    endDate: '',
    schoolOid: '',
  };

export interface GetMedicineStockCorrectionListApiForm {
  type: string;
  schoolOid: number | null;
  medicineOid?: number | null;
}

export const defaultGetMedicineStockCorrectionListApiForm: GetMedicineStockCorrectionListApiForm =
  {
    type: '',
    schoolOid: null,
    medicineOid: null,
  };

export interface GetMedicineListApiForm {
  keyword?: string;
  type: string;
  isChoseong?: boolean;
  startStr?: string;
  endStr?: string;
  limit?: string;
  pageNo?: string;
}

export const defaultGetMedicineListApiForm: GetMedicineListApiForm = {
  keyword: '',
  type: '',
  isChoseong: false,
  startStr: '',
  endStr: '',
  limit: '',
  pageNo: '',
};

export interface GetMedicineBangOidApiForm {
  oid: string | number;
}

export const defaultGetMedicineBangOidApiForm: GetMedicineBangOidApiForm = {
  oid: '',
};

export interface GetMedicineBangOidForm {
  oid?: string;
  abbrName?: string;
  name?: string;
  size?: string;
  url?: string;
  usage?: string;
  effect?: string;
  storeMethod?: string;
  maker?: string;
  type?: string;
  form?: string;
}

export interface PostMedicineFormSymptomCategoryInfo {
  name?: string;
  oid?: number | null;
  symptomBaseOid?: number | null;
  symptomOid?: number | null;
}

export interface GetMedicineOidFormSymptomCategoryInfo {
  name?: string;
  oid?: number | null;
  symptomBaseOid?: number | null;
  symptomOid?: number | null;
}

export interface PatchMedicineOidFormSymptomCategoryInfo {
  name?: string;
  oid?: number | null;
  symptomBaseOid?: number | null;
  symptomOid?: number | null;
}
