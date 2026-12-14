// 거래처 상세 조회 [응답]
export interface GetVendorIdForm {
  vendorId: number;
  siteId: number;
  vendorName: string;
  vendorCode: string;
  managerName: string;
  phone: string;
  email: string;
  address: string;
  status: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  siteName: string;
}

// 거래처 목록 조회 [요청]
export interface GetVendorApiForm {
  limit: number;
  pageNo: number;
  siteId: number | null;
  gubun: string;
  keyword: string;
}
export const defaultGetVendorApiForm: GetVendorApiForm = {
  limit: 100000,
  pageNo: 1,
  siteId: null,
  gubun: '',
  keyword: '',
};
// 거래처 목록 조회 [응답]
export interface GetVendorForm {
  list: GetVendorFormList[];
  totalCount: number;
}
export interface GetVendorFormList {
  vendorId: number;
  siteId: number;
  ceoName: string;
  vendorName: string;
  vendorCode: string;
  managers: string;
  managerPhone: string;
  managerEmail: string;
  address: string;
  status: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  siteName: string;
}

// 거래처 등록 [요청]
export interface PostVendorApiForm {
  siteId: number | null;
  vendorName: string;
  managers: string;
  ceoName: string;
  managerPhone: string;
  managerEmail: string;
  address: string;
  description: string;
}
export const defaultPostVendorApiForm: PostVendorApiForm = {
  siteId: null,
  vendorName: '',
  managers: '',
  ceoName: '',
  managerPhone: '',
  managerEmail: '',
  address: '',
  description: '',
};

// 거래처 수정 [요청]
export interface PutVendorIdApiForm {
  id: number | null;
  vendorName: string;
  ceoName: string;
  managers: string;
  managerPhone: string;
  managerEmail: string;
  address: string;
  description: string;
}
export const defaultPutVendorIdApiForm: PutVendorIdApiForm = {
  id: null,
  ceoName: '',
  vendorName: '',
  managers: '',
  managerPhone: '',
  managerEmail: '',
  address: '',
  description: '',
};
