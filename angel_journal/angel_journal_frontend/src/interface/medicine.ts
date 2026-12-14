import dayjs from 'dayjs';

// 2. 등록된 학교 약품 목록 조회 [응답]
export interface GetMedicineForm {
  oid: number;
  drugCode: string;
  drugName: string;
  abbrName: string;
  qttyDose: string; // 용량 수치
  unitDose: string; // 용량 단위
  bang1004ItemOid: string;
  url: string;
  usage: string; // 사용법
  effect: string; // 효능/효과
  storeMethod: string; // 보관 방법
  maker: string; // 제조사
  type: string; // 제형 또는 분류
  symptomCategoryList: string[];
  symptomCategoryInfo: GetMedicineFormSymptomCategoryInfo[];
  expireDate1: string; // 선부 (ex. 제조일)
  expireDate2: string; // 후부 (ex. 유통기한)
  sympDetailOids?: string;
}
export interface GetMedicineFormSymptomCategoryInfo {
  symptomCategory: string;
  symptomCategoryCode: string;
}

// 3. 의약품 등록 요청 목록 조회 [요청]
export interface GetMedicineRequestApiForm {
  schoolOid: number | null;
  limit: number;
  pageNo: number;
}
export const defaultGetMedicineRequestApiForm: GetMedicineRequestApiForm = {
  schoolOid: null,
  limit: 3,
  pageNo: 1,
};
// 3. 의약품 등록 요청 목록 조회 [응답]
export interface GetMedicineRequestForm {
  oid: number;
  memberOid: number;
  company: string;
  name: string;
  state: number;
  note: string;
  packageUnit: string;
  link: string;
  registDt: string; // 등록일
  updateDt: string; // 수정일
  memberName: string;
  schoolName: string;
}

// 4. 약품 단일 상세 정보 [응답]
export interface GetMedicineOidForm {
  oid: number;
  drugCode: string;
  drugName: string;
  abbrName: string;
  qttyDose: string;
  unitDose: string;
  bang1004ItemOid: string;
  url: string;
  usage: string;
  effect: string;
  storeMethod: string;
  maker: string;
  type: string;
  symptomCategoryList: string[];
  expireDate1: string;
  expireDate2: string;
}

// 5. 의약품 사용 내역 [요청]
export interface GetMedicineOidHistoryApiForm {
  oid: number | null;
  startDate: string;
  endDate: string;
}
export const defaultGetMedicineOidHistoryApiForm: GetMedicineOidHistoryApiForm =
  {
    oid: null,
    startDate: dayjs().startOf('month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
  };
// 5. 의약품 사용 내역 [응답]
export interface GetMedicineOidHistoryForm {
  drugName: string;
  abbrName: string;
  date: string;
  unitDose: string;
  qttyDose: number;
  count: number;
}

// 6. 의약품 재고 현황 [요청]
export interface GetMedicineStockApiForm {
  type: string;
  keyword: string;
  startDate: string;
  endDate: string;
  schoolOid: number | null;
}
export const defaultGetMedicineStockApiForm: GetMedicineStockApiForm = {
  type: 'MEDICINE',
  keyword: '',
  startDate: dayjs().startOf('month').format('YYYY-MM-DD'),
  endDate: dayjs().endOf('month').format('YYYY-MM-DD'),
  schoolOid: null,
};
// 6. 의약품 재고 현황 [응답]
export interface GetMedicineStockForm {
  medicineOid: number;
  bang1004ItemOid: string;
  drugName: string;
  abbrName: string;
  symptomCategoryCodeList: string[];
  symptomCategoryList: string[];
  url: string;
  unitDose: string;
  qttyDose: string;
  memo: string;
  used: number;
  buy: number;
  stock: number;
  expireDate1: string;
  expireDate2: string;
  type: string;
  usage: string;
  effect: string;
  storeMethod: string;
  maker: string;
}

// 7. 재고 현황 엑셀 다운로드 [요청]
export interface GetMedicineStockExcelApiForm {
  type: string;
  keyword: string;
  startDate: string;
  endDate: string;
  schoolOid: number | null;
}
export const defaultGetMedicineStockExcelApiForm: GetMedicineStockExcelApiForm =
  {
    type: '',
    keyword: '',
    startDate: '',
    endDate: '',
    schoolOid: null,
  };

// 8. 전체 의약 목록(천사방) [요청]
export interface GetMedicineListApiForm {
  keyword: string;
  type: string;
  schoolOid?: number | null;
  limit: number;
  pageNo: number;
}
export const defaultGetMedicineListApiForm: GetMedicineListApiForm = {
  keyword: '',
  type: 'DRUG', // 의약외품(QUASI) 제외 (26.02.13) ~ 추후 유지보수 시 ALL 로
  limit: 4,
  pageNo: 1,
};
// 8. 전체 의약 목록(천사방) [응답]
export interface GetMedicineListForm {
  oid: number;
  abbrName: string;
  name: string;
  size: string;
  url: string;
  usage: string;
  effect: string;
  storeMethod: string;
  maker: string;
  type: string;
  form: string;
  isRegistered?: boolean;
}

// 9. 의약품 등록 요청 정보 업데이트 [요청]
export interface PatchMedicineRequestApiForm {
  oid: number | null;
  memberOid: number | null;
  company: string;
  name: string;
  packageUnit: string;
  state: number;
  note: string;
  link: string;
}
export const defaultPatchMedicineRequestApiForm: PatchMedicineRequestApiForm = {
  oid: null,
  memberOid: null,
  company: '',
  name: '',
  packageUnit: '',
  state: 0,
  note: '',
  link: '',
};

// 10. 의약품 수정 [요청]
export interface PatchMedicineOidApiForm {
  oid: number | null;
  abbrName: string;
  usingAmount: string;
  unit: string;
  expireDate1: string;
  expireDate2: string;
  symptomCategoryCodeList: string[];
  symptomBaseOidList?: number[];
}
export const defaultPatchMedicineOidApiForm: PatchMedicineOidApiForm = {
  oid: null,
  abbrName: '',
  usingAmount: '',
  unit: '',
  expireDate1: '',
  expireDate2: '',
  symptomCategoryCodeList: [],
  symptomBaseOidList: [],
};

// 11. 의약품 사용 등록 [요청]
export interface PostMedicineApiForm {
  schoolOid: number | null;
  bang1004ItemOid: string;
  abbrName: string;
  usingAmount: string;
  unit: string;
  expireDate1: string | null;
  expireDate2: string | null;
  symptomCategoryCodeList: string[];
  symptomBaseOidList?: number[];
  symptomBaseNameList?: string[];
}
export const defaultPostMedicineApiForm: PostMedicineApiForm = {
  schoolOid: null,
  bang1004ItemOid: '',
  abbrName: '',
  usingAmount: '',
  unit: '',
  expireDate1: null,
  expireDate2: null,
  symptomCategoryCodeList: [],
  symptomBaseOidList: [],
};

// 12. 의약품 등록 요청 생성 [요청]
export interface PostMedicineRequestApiForm {
  memberOid: number | null;
  company: string;
  name: string;
  packageUnit: string;
  note: string;
  link: string;
}
export const defaultPostMedicineRequestApiForm: PostMedicineRequestApiForm = {
  memberOid: null,
  company: '',
  name: '',
  packageUnit: '',
  note: '',
  link: '',
};

// 의약품 구매/재고보정 목록 [요청]
export interface GetMedicineStockCorrenctionListApiForm {
  type: string;
  schoolOid: number | null;
  medicineOid: number | null;
}

// 의약품 구매/재고보정 목록 [응답]
export interface GetMedicineStockCorrenctionListForm {
  idx: number | null;
  medicineOid: number | null;
  type: string;
  qtty: number;
  date: string;
  note: string;
  registDt: string;
  updateDt: string;
  registMemoid: number;
  updateMemoid: number;
  dbsts: string;
}
export const defaultGetMedicineStockCorrenctionListForm: GetMedicineStockCorrenctionListForm =
  {
    idx: null,
    medicineOid: null,
    type: '',
    qtty: 0,
    date: '',
    note: '',
    registDt: '',
    updateDt: '',
    registMemoid: 0,
    updateMemoid: 0,
    dbsts: '',
  };

// 의약품 재고 정보 수정 [요청]
export interface PostMedicineStockApiForm {
  oid: number | null;
  idx: number | null;
  medicineOid: number | null;
  qtty: number;
  date: string;
  type: string;
  note: string;
}
export const defaultPostMedicineStockApiForm: PostMedicineStockApiForm = {
  oid: null,
  idx: null,
  medicineOid: null,
  qtty: 0,
  date: '',
  type: '',
  note: '',
};
