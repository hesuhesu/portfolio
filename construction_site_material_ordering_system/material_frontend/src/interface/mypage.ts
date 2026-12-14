// 마이페이지 [응답]
export interface GetMyPageForm {
  uid: number;
  uname: string;
  uphone: string;
  uemail: string;
  ulevel: string;
  companyName: string;
  ceoName: string;
  isAdmin: boolean;
  isCEO: boolean;
  companyInfo: GetMyPageFormCompanyInfo | null;
  sites: GetMyPageFormSites;
  hasCompany: boolean;
}
export interface GetMyPageFormCompanyInfo {
  companyId: number;
}
export interface GetMyPageFormSites {
  totalCount: number;
  list: GetMyPageFormSitesList[];
}
export interface GetMyPageFormSitesList {
  siteId: number;
  siteName: string;
  role: string;
  teamId: number;
  teamName: string;
  job: string;
  status: string;
  siteStatus: string;
  createdAt: string;
  updatedAt: string;
  permissions?: SitePermissionsForm;
}

// 나의 권한 [응답]
export interface GetMyPageRoleListForm {
  isAdmin: boolean;
  isCEO: boolean;
  companyInfo: GetMyPageRoleListFormCompanyInfo | null;
  myWorkSiteList: GetMyPageRoleListFormMyWorkSiteList[];
}
export interface GetMyPageRoleListFormCompanyInfo {
  limit: number;
  pageNo: number;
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
export interface GetMyPageRoleListFormMyWorkSiteList {
  siteId: number;
  siteName: string;
  role: string;
  teamId: number;
  teamName: string;
  job: string;
  status: string;
}

export interface SitePermissionsForm {
  viewPrice: boolean;
}
