// 요청 인터페이스
export interface GetOwnerRoomSearchApiForm {
  targets: string[]; // 대상 구분: K, E, M, H, SPECIAL, TOCARE, W, C
  gender: string; // 성별: 'ALL' (전체) / 'M' (남) / 'F' (여)
  region: string | null; // 지역 필터 (region01 기준)
  regionKeyword: string | null; // 지역 키워드 검색
  startDate: string; // YYYYMMDD 형식
  endDate: string; // YYYYMMDD 형식
  useGender: boolean;
}

export const defaultGetOwnerRoomSearchApiForm: GetOwnerRoomSearchApiForm = {
  targets: ['K', 'E', 'M', 'H'],
  gender: 'ALL',
  region: '',
  regionKeyword: null,
  startDate: '',
  endDate: '',
  useGender: true,
};

// 응답 인터페이스
export interface SymptomCategory {
  code: string; // A, B, C, ... P
  codeValue: string; // 외상, 두통, 호흡기계 등
}

export interface GenderData {
  gender: string; // 'M', 'F', '계'
  A: number;
  B: number;
  C: number;
  D: number;
  E: number;
  F: number;
  G: number;
  H: number;
  I: number;
  J: number;
  K: number;
  L: number;
  M: number;
  N: number;
  O: number;
  P: number;
  total: number;
  [key: string]: string | number; // 동적 접근용
}

export interface TargetGroup {
  targetType: string; // 유치원, 초등, 중등, 고등 등
  data: GenderData[];
}

export interface GetOwnerRoomSearchForm {
  symptomCategories: SymptomCategory[];
  data: TargetGroup[];
  summary: GenderData[];
  schoolCount: number;
  maleStudentCount: number;
  femaleStudentCount: number;
  useGender: boolean;
}
