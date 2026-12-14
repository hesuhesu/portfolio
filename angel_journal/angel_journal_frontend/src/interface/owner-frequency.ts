import dayjs from 'dayjs';

// 다빈도 약품현황 검색 [요청]
export interface GetOwnerFrequencySearchApiForm {
  targets: string[]; // 대상 구분: K, E, M, H, SPECIAL, TOCARE, W, C
  gender: string; // 성별: 'ALL' (전체) / 'M' (남) / 'F' (여)
  region: string | null; // 지역 필터 (region01 기준)
  regionKeyword: string | null; // 지역 키워드 검색
  startDate: string; // YYYYMMDD 형식
  endDate: string; // YYYYMMDD 형식
  useGender: boolean;
}
export const defaultGetOwnerFrequencySearchApiForm: GetOwnerFrequencySearchApiForm =
  {
    targets: ['K', 'E', 'M', 'H'],
    gender: 'ALL',
    region: '',
    regionKeyword: null,
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    useGender: true,
  };
// 다빈도 약품현황 조회 [응답]
export interface GetOwnerFrequencySearchForm {
  medicines: GetOwnerFrequencySearchFormMedicines[];
  summary: GetOwnerFrequencySearchFormSummary[];
  schoolCount: number;
  maleStudentCount: number;
  femaleStudentCount: number;
  useGender: boolean;
}
export interface GetOwnerFrequencySearchFormMedicines {
  drugName: string;
  data: GetOwnerFrequencySearchFormDataData[];
}
export interface GetOwnerFrequencySearchFormDataData {
  gender: string;
  total: number;
  m: number;
  k: number;
  e: number;
  h: number;
}
export interface GetOwnerFrequencySearchFormSummary {
  gender: string;
  total: number;
  m: number;
  k: number;
  e: number;
  h: number;
}

// 약품별 이용현황 엑셀 다운로드 [요청]
export interface GetOwnerFrequencyExcelDownloadApiForm {
  targets: string[]; // 대상 구분: K, E, M, H, SPECIAL, TOCARE, W, C
  gender: string; // 성별: 'ALL' (전체) / 'M' (남) / 'F' (여)
  region: string | null; // 지역 필터 (region01 기준)
  regionKeyword: string | null; // 지역 키워드 검색
  startDate: string; // YYYYMMDD 형식
  endDate: string; // YYYYMMDD 형식
}
export const defaultGetOwnerFrequencyExcelDownloadApiForm: GetOwnerFrequencyExcelDownloadApiForm =
  {
    targets: ['K', 'E', 'M', 'H'],
    gender: 'ALL',
    region: null,
    regionKeyword: null,
    startDate: '',
    endDate: '',
  };
