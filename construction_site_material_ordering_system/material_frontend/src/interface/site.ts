// 현장 상세 조회 [응답]
export interface GetSiteIdForm {
  siteId: number;
  siteName: string;
  siteCode: string;
  status: string;
  managers: string;
  zipcode: string;
  address: string;
  addressDetail: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  companyId: number;
  companyName: string;
  companyCode: string;
  ceoName: string;
  phone: string;
  email: string;
  bizNumber: string;
  lv3UserCount: number;
  lv4UserCount: number;
  lv5UserCount: number;
}

// 현장 목록 조회 [요청]
export interface GetSiteApiForm {
  limit?: number;
  pageNo?: number;
  gubun: string;
  keyword: string;
}
export const defaultGetSiteApiForm: GetSiteApiForm = {
  limit: 10,
  pageNo: 1,
  gubun: '1',
  keyword: '',
};
// 회사별 현장 리스트 조회 [요청]
export interface GetSiteCompanyApiForm {
  limit: number;
  pageNo: number;
  gubun: string;
  keyword: string;
  companyId: number | null;
}
export const defaultGetSiteCompanyApiForm: GetSiteCompanyApiForm = {
  limit: 100000,
  pageNo: 1,
  gubun: '',
  keyword: '',
  companyId: null,
};

// 내 현장 리스트 조회(내 회사의 현장 조회) [요청]
export interface GetSiteV2ApiForm {
  limit: number;
  pageNo: number;
  gubun: string;
  keyword: string;
  companyId: number | null;
}
export const defaultGetSiteV2ApiForm: GetSiteV2ApiForm = {
  limit: 1000,
  pageNo: 1,
  gubun: '',
  keyword: '',
  companyId: null,
};
// 내 현장 리스트 조회(내 회사의 현장 조회) [응답]
export interface GetSiteV2Form {
  totalCount: number;
  list: GetSiteV2FormList[];
}
export interface GetSiteV2FormList {
  siteId: number;
  siteName: string;
  siteCode: string;
  managers: string;
  lv3UserCount: number;
  lv4UserCount: number;
  lv5UserCount: number;
  uphone: string;
  status: string;
}
// 현장 리스트 조회(회사 상관없이 모든 회사) [요청]
export interface GetSiteAllApiForm {
  limit: number;
  pageNo: number;
  gubun: string;
  keyword: string;
}
export const defaultGetSiteAllApiForm: GetSiteAllApiForm = {
  limit: 10,
  pageNo: 1,
  gubun: '1',
  keyword: '',
};

// 현장 목록 조회 [응답]
export interface GetSiteForm {
  list: GetSiteFormList[];
  totalCount: number;
}
export interface GetSiteFormList {
  siteId: number;
  siteName: string;
  siteCode: string;
  status: string;
  managers: string;
  zipcode: string;
  address: string;
  addressDetail: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  companyId: number;
  companyName: string;
  companyCode: string;
  ceoName: string;
  phone: string;
  email: string;
  bizNumber: string;
}

// 현장 등록 [요청]
export interface PostSiteApiForm {
  companyId: number | null;
  siteName: string;
  managers: string;
  zipcode: string;
  address: string;
  addressDetail: string;
  description: string;
}
export const defaultPostSiteApiForm: PostSiteApiForm = {
  companyId: null,
  siteName: '',
  managers: '',
  zipcode: '',
  address: '',
  addressDetail: '',
  description: '',
};

// 현장 수정 [요청]
export interface PutSiteIdApiForm {
  id: number | null;
  siteName: string;
  managers: string;
  ceoName: string;
  companyCode: string;
  zipcode: string;
  address: string;
  addressDetail: string;
  description: string;
}
export const defaultPutSiteIdApiForm: PutSiteIdApiForm = {
  id: null,
  siteName: '',
  ceoName: '',
  companyCode: '',
  managers: '',
  zipcode: '',
  address: '',
  addressDetail: '',
  description: '',
};
