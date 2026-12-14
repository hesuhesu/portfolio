export interface GetCustomerApiForm {
  franchiseId: number | null;
  nameKeyword: string;
  typeList: string;
  isActive: string | null;
  limit: number;
  pageNo: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetCustomerApiForm: GetCustomerApiForm = {
  franchiseId: null,
  nameKeyword: '',
  typeList: '',
  isActive: '',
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
  type: string;
  managerId: number;
  birth: string; // ISO 날짜 문자열 (예: "1999-01-01")
  remarks: string | null;
  isActive: string;
  centerName: string;
  managerName: string;
  defaultNumber: string;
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
