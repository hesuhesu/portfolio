export interface GetCustomerMergeFranchiseIdApiForm {
  /** 중복 고객 조회 [요청] */
  franchiseId: number | null;
  keyword: string;
  limit: number;
  pageNo: number;
}
export const defaultGetCustomerMergeFranchiseIdApiForm: GetCustomerMergeFranchiseIdApiForm =
  {
    franchiseId: null,
    keyword: '',
    limit: 5,
    pageNo: 1,
  };

export interface GetCustomerMergeFranchiseIdFormItemCustomerItem {
  birth: string;
  chargeName: string;
  createdAt: string;
  customerId: number;
  customerName: string;
  customerAlias?: string;
  phoneNumber: string;
  groupKey: string;
}
export interface GetCustomerMergeFranchiseIdFormItem {
  /** 중복 고객 조회 [응답] */
  groupKey: string;
  customers: GetCustomerMergeFranchiseIdFormItemCustomerItem[];
}

export interface GetCustomerMergeFranchiseIdForm {
  result: GetCustomerMergeFranchiseIdFormItem[];
  totalCount: number;
}
