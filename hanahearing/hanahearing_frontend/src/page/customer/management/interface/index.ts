export interface GetCustomerApiForm {
  franchiseId: number | null;
  all?: boolean;
  right?: boolean;
  /** 정보동의 필터 — true일 때만 API에 term=true 전달 */
  term?: boolean;
  nameKeyword: string;
  typeList: string;
  isActive: string | null;
  limit: number;
  pageNo: number;
  /** 목록 정렬 컬럼 (BE 화이트리스트) */
  sortBy?: string | null;
  /** asc | desc */
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetCustomerApiForm: GetCustomerApiForm = {
  franchiseId: null,
  term: false,
  nameKeyword: '',
  typeList: '',
  isActive: 'true',
  limit: 10,
  pageNo: 1,
  sortBy: null,
  sortDir: null,
};
export interface CustomerItem {
  customerId: number;
  franchiseId: number;
  code: string | null;
  name: string;
  alias: string;
  type: string;
  managerId: number;
  birth: string; // ISO 날짜 문자열 (예: "1999-01-01")
  remarks: string | null;
  isActive: string;
  centerName: string;
  managerName: string;
  defaultNumber: string;
  /** 정보동의 유형 — null이면 미동의 표시 */
  agreeType?: string | null;
  /** 모바일 앱코드 발급 여부 */
  hasMoAppCode?: boolean | null;
}
export interface GetCustomerForm {
  list: CustomerItem[];
  totalCount: number;
}

export interface PostCustomerExcelApiForm {
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  nameKeyword: string;
  typeList: string[]; // 1: 구매, 2: 미구매, 3: T 착용
  isActive: string | null;
}
export const defaultPostCustomerExcelApiForm: PostCustomerExcelApiForm = {
  limit: 10,
  pageNo: 1,
  franchiseId: null,
  nameKeyword: '',
  typeList: [],
  isActive: 'true',
};
