// 단일 회사 조회 [응답]
export interface GetCompanyIdForm {
  companyId: number;
  companyName: string;
  status: string;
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

// 회사 목록 조회 [요청]
export interface GetCompanyApiForm {
  gubun: string;
  keyword: string;
  limit: number;
  pageNo: number;
}
export const defaultGetCompanyApiForm: GetCompanyApiForm = {
  gubun: '',
  keyword: '',
  limit: 10,
  pageNo: 1,
};

// 회사 목록 조회 [응답]
export interface GetCompanyForm {
  companyId: number;
  companyName: string;
  status: string;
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

// 회사 등록 [요청]
export interface PostCompanyApiForm {
  companyId?: number | null; // hidden
  companyName: string;
  companyCode?: string | null; // hidden
  ceoName: string;
  bizNumber: string;
  zipcode: string;
  address: string;
  addressDetail: string;
  phone: string;
  email: string;
  description: string;
}
export const defaultPostCompanyApiForm: PostCompanyApiForm = {
  companyId: null,
  companyName: '',
  companyCode: null,
  ceoName: '',
  bizNumber: '',
  zipcode: '',
  address: '',
  addressDetail: '',
  phone: '',
  email: '',
  description: '',
};

// 회사 업데이트 [요청]
export interface PutCompanyIdApiForm {
  id: string;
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
export const defaultPutCompanyIdApiForm: PutCompanyIdApiForm = {
  id: '',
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
