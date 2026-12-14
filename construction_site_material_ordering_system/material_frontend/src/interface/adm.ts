// 계정 승인 목록 [요청]
export interface GetAdmAccountApiForm {
  limit: number;
  pageNo: number;
  gubun: string;
  keyword: string;
}
export const defaultGetAdmAccountApiForm: GetAdmAccountApiForm = {
  limit: 1000,
  pageNo: 1,
  gubun: '',
  keyword: '',
};
// 계정 승인 목록 [응답]
export interface GetAdmAccountForm {
  list: GetAdmAccountFormList[];
  totalCount: number;
}
export interface GetAdmAccountFormList {
  uid: string;
  uemail: string;
  uname: string;
  status: string;
  lastLoginAt: string;
  companyName: string;
  ceoName: string;
  accessToken: string;
  ustatus: string;
  companyId: number;
  companyCode: string;
  createdAt: string;
  phone: string;
  email: string;
  bizNumber: string;
  zipcode: string;
  address: string;
  addressDetail: string;
  description: string;
}

// 관리자 회사 상세 조회 [응답]
export interface GetAdmCompanyIdForm {
  companyId: number;
  companyName: string;
  status: string;
  siteCount: number;
  companyCode: string;
  createdAt: string;
  ceoName: string;
  phone: string;
  email: string;
  bizNumber: string;
  zipcode: string;
  address: string;
  addressDetail: string;
  description: string;
}

// 회사관리 목록조회 [요청]
export interface GetAdmCompanyApiForm {
  limit: number;
  pageNo: number;
  gubun: string;
  keyword: string;
}
export const defaultGetAdmCompanyApiForm: GetAdmCompanyApiForm = {
  limit: 10,
  pageNo: 1,
  gubun: '',
  keyword: '',
};
// 회사관리 목록조회 [응답]
export interface GetAdmCompanyForm {
  list: GetAdmCompanyFormList[];
  totalCount: number;
}
export interface GetAdmCompanyFormList {
  companyId: number;
  companyName: string;
  status: string;
  siteCount: number;
  companyCode: string;
  createdAt: string;
  ceoName: string;
  phone: string;
  email: string;
  bizNumber: string;
  zipcode: string;
  address: string;
  addressDetail: string;
  description: string;
}

// 관리자 회사 수정 [요청]
export interface PutAdmCompanyIdApiForm {
  id: number | null;
  companyName: string;
  companyCode: string;
  ceoName: string;
  bizNumber: string;
  zipcode: string;
  address: string;
  addressDetail: string;
  phone: string;
  email: string;
  description: string;
}
export const defaultPutAdmCompanyIdApiForm: PutAdmCompanyIdApiForm = {
  id: null,
  companyName: '',
  companyCode: '',
  ceoName: '',
  bizNumber: '',
  zipcode: '',
  address: '',
  addressDetail: '',
  phone: '',
  email: '',
  description: '',
};
