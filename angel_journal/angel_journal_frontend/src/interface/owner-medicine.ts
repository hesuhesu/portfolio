import dayjs from 'dayjs';

// 전국 약품별 이용현황 조회 [요청]
export interface GetOwnerMedicineSearchApiForm {
  targets: string[]; // 대상 구분: K, E, M, H, SPECIAL, TOCARE, W, C
  gender: string; // 성별: 'ALL' (전체) / 'M' (남) / 'F' (여)
  medicineOid: string | null; // 약품 고유번호
  region: string | null; // 지역 필터 (region01 기준)
  regionKeyword: string | null; // 지역 키워드 검색
  startDate: string; // YYYYMMDD 형식
  endDate: string; // YYYYMMDD 형식
  useGender: boolean;
}
export const defaultGetOwnerMedicineSearchApiForm: GetOwnerMedicineSearchApiForm =
  {
    targets: ['K', 'E', 'M', 'H'],
    gender: 'ALL',
    medicineOid: null,
    region: '',
    regionKeyword: null,
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    useGender: true,
  };
// 전국 약품별 이용현황 조회 [응답]
export interface GetOwnerMedicineSearchForm {
  data: GetOwnerMedicineSearchFormData[];
  summary: GetOwnerMedicineSearchFormSummary[];
  schoolCount: number;
  maleStudentCount: number;
  femaleStudentCount: number;
  useGender: boolean;
}
export interface GetOwnerMedicineSearchFormData {
  targetType: string;
  data: GetOwnerMedicineSearchFormDataData[];
}
export interface GetOwnerMedicineSearchFormDataData {
  gender: string;
  studentCount: number;
  usageCount: number;
}
export interface GetOwnerMedicineSearchFormSummary {
  gender: string;
  studentCount: number;
  usageCount: number;
}

// 약품별 이용현황 엑셀 다운로드 [요청]
export interface GetOwnerMedicineExcelDownloadApiForm {
  targets: string[]; // 대상 구분: K, E, M, H, SPECIAL, TOCARE, W, C
  gender: string; // 성별: 'ALL' (전체) / 'M' (남) / 'F' (여)
  medicineOid: string; // 약품 고유번호
  region: string | null; // 지역 필터 (region01 기준)
  regionKeyword: string | null; // 지역 키워드 검색
  startDate: string; // YYYYMMDD 형식
  endDate: string; // YYYYMMDD 형식
}
export const defaultGetOwnerMedicineExcelDownloadApiForm: GetOwnerMedicineExcelDownloadApiForm =
  {
    targets: ['K', 'E', 'M', 'H'],
    gender: 'ALL',
    medicineOid: '',
    region: null,
    regionKeyword: null,
    startDate: '',
    endDate: '',
  };

// 의약품 등록 요청 관리 목록 조회 [요청]
export interface GetOwnerMedicineRequestApiForm {
  state: string; // 요청 상태: 'ALL' (전체) / 'WAIT' (대기) / 'APPROVE' (승인) / 'REJECT' (반려)
  startDate: string;
  endDate: string;
  keyword: string;
}
export const defaultGetOwnerMedicineRequestApiForm: GetOwnerMedicineRequestApiForm =
  {
    state: '',
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    keyword: '',
  };
// 의약품 등록 요청 관리 목록 조회 [응답]
export interface GetOwnerMedicineRequestForm {
  oid: number;
  memberOid: number;
  company: string;
  name: string;
  state: string;
  note: string;
  packageUnit: string;
  link: string;
  registDt: string;
  updateDt: string;
  memberName: string;
  schoolName: string;
}

// 의약품 등록 요청 정보 업데이트 [요청]
export interface PatchOwnerMedicineRequestOidApiForm {
  oid: number | null;
  memberOid: number | null;
  company: string;
  name: string;
  packageUnit: string;
  state: number;
  note: string;
  link: string;
}
export const defaultPatchOwnerMedicineRequestOidApiForm: PatchOwnerMedicineRequestOidApiForm =
  {
    oid: null,
    memberOid: null,
    company: '',
    name: '',
    packageUnit: '',
    state: 0,
    note: '',
    link: '',
  };
