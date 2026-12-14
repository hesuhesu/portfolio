// 멤버 상세 조회 [응답]
export interface GetMemberIdForm {
  memberId: number;
  uname: string;
  uphone: string;
  uemail: string;
  siteRole: string;
  uid: number;
  job: string;
  status: string;
  siteId: number;
  siteJoinedAt: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  companyId: number;
  companyName: string;
  teamId: number;
  teamName: string;
  teamJoinedAt: string;
  acceptedUid: number;
  acceptedName: string;
}

// 멤버 목록 조회 [요청]
export interface GetMemberApiForm {
  limit: number;
  pageNo: number;
  siteId: number | null;
  teamId: string | null;
  gubun: string;
  keyword: string;
  roleFilter: string;
  viewPriceFilter: string;
}
export const defaultGetMemberApiForm: GetMemberApiForm = {
  limit: 100000,
  pageNo: 1,
  siteId: null,
  teamId: null,
  gubun: '',
  keyword: '',
  roleFilter: '',
  viewPriceFilter: '',
};
// 멤버 목록 조회 [응답]
export interface GetMemberForm {
  list: GetMemberFormList[];
  totalCount: number;
}
export interface GetMemberFormList {
  memberId: number;
  uname: string;
  uphone: string;
  uemail: string;
  siteRole: string;
  uid: number;
  job: string;
  status: string;
  siteId: number;
  siteJoinedAt: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  companyId: number;
  companyName: string;
  teamId: number;
  teamName: string;
  teamJoinedAt: string;
  acceptedUid: number;
  acceptedName: string;
  role: string;
  canViewPrice?: boolean;
}

// 멤버 등록 [요청]
export interface PostMemberApiForm {
  companyId: number | null;
  teamId: number | null;
  name: string;
  phone: string;
  email: string;
  position: string;
  job: string;
  description: string;
}
export const defaultPostMemberApiForm: PostMemberApiForm = {
  companyId: null,
  teamId: null,
  name: '',
  phone: '',
  email: '',
  position: '',
  job: '',
  description: '',
};

// 멤버 수정 [요청]
export interface PutMemberIdApiForm {
  id: number | null;
  name: string;
  phone: string;
  email: string;
  position: string;
  job: string;
  description: string;
  siteId: number | null;
  teamId: number | null;
}
export const defaultPutMemberIdApiForm: PutMemberIdApiForm = {
  id: null,
  name: '',
  phone: '',
  email: '',
  position: '',
  job: '',
  description: '',
  siteId: null,
  teamId: null,
};

// 멤버 권한 수정 [요청]
export interface PutMemberRoleApiForm {
  siteId: number | null;
  uid: string;
  job: string;
  role: string;
  teamId: string | null;
  canViewPrice?: boolean;
}

// 노출 권한 일괄 수정 [요청]
export interface PutBulkMemberExposureApiForm {
  siteId: number;
  role: '4' | '5';
  canViewPrice: boolean;
}

// 노출 권한 일괄 수정 [응답]
export interface PutBulkMemberExposureResForm {
  updatedCount: number;
}
