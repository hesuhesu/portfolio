// 인증 방식 설정 조회 [응답]
export interface GetOwnerAdminSettingsUserConfigAuthWayForm {
  idx: number;
  type: string;
  authWay: string;
  createdDt: string;
  updatedDt: string;
}

// 회원 검색 [요청]
export interface GetOwnerAdminSettingsUserSearchApiForm {
  keyword: string | null;
  dbsts: string | null;
  limit: number;
  pageNo: number;
  sortColumn?: 'sort1' | 'sort3' | 'sort4' | 'sort5' | 'sort6' | null;
  sortDirection?: 'up' | 'down' | null;
}
export const defaultGetOwnerAdminSettingsUserSearchApiForm: GetOwnerAdminSettingsUserSearchApiForm =
  {
    keyword: null,
    dbsts: '',
    limit: 500,
    pageNo: 1,
    sortColumn: null,
    sortDirection: null,
  };
// 회원 검색 [응답]
export interface GetOwnerAdminSettingsUserSearchForm {
  data: GetOwnerAdminSettingsUserSearchFormData[];
  totalCount: number;
  filteredCount: number;
  currentPage: number;
  totalPages: number;
}
export interface GetOwnerAdminSettingsUserSearchFormData {
  memberOid: number;
  memberId: string;
  memberName: string;
  schoolName: string;
  businessNum?: string;
  region01: string;
  level: number;
  tel: string;
  loginCnt: number;
  registDt: string; // "YYYYMMDD"
  loginStatus: string; // "접속중" 등
  loginDt: string; // "YYYYMMDD" 최종 접속일
  dbsts: string; // A, D 등 상태값
  /** quit_feedback.feedback (최신), 해지사유 툴팁용 */
  quitFeedback?: string | null;
  /** quit_feedback.regist_dt (최신), yyyy-MM-dd HH:mm:ss */
  quitFeedbackRegistDt?: string | null;
  adminMemo: string;
  email: string;
  adminYn: string;
  schoolList: GetOwnerAdminSettingsUserSearchFormDataSchoolList[];
  menuInfo: { upperMenu: string; lowerMenu: string };
}
export interface GetOwnerAdminSettingsUserSearchFormDataSchoolList {
  oid: number;
  schoolName: string;
  businessNum?: string;
  region01: string;
  adminYn: string;
  approvedYn: string;
  adminWaitingYn: string;
}

// 회원 로그인 이력 조회 [응답]
export interface GetOwnerAdminSettingsUserMembersMemberOidLoginHistoryForm {
  loginDt: string;
  loginIp: string;
  region: string;
  browser: string;
  country: string;
}

// 회원정보 수정 [요청]
export interface PutOwnerAdminSettingsUserMembersMemberOidApiForm {
  memberOid: number | null;
  schoolList: PutOwnerAdminSettingsUserMembersMemberOidApiFormSchoolList[];
  password: string | null;
  email: string;
  adminMemo: string;
}
export interface PutOwnerAdminSettingsUserMembersMemberOidApiFormSchoolList {
  schoolOid: number | null | string;
  schoolName: string;
  businessNum?: string;
  adminYn: string;
}

export interface PatchOwnerAdminSettingsUserMembers1004BangInfoMemberOidApiForm {
  memberOid: number | null;
  password: string | null;
  email: string;
}

// 학교 상세정보 조회 [응답]
export interface GetOwnerAdminSettingsSchoolSchoolOidForm {
  oid: number;
  schoolName: string;
  businessNum?: string;
  type: string;
  schoolSub: string;
  zip: string;
  addr1: string;
  addr2: string;
  region1: string;
  region2: string;
  registDt: string;
  updateDt: string;
}

// 학교 검색 [요청]
export interface GetOwnerAdminSettingsSchoolSearchApiForm {
  keyword: string;
  limit: number;
  pageNo: number;
}
export const defaultGetOwnerAdminSettingsSchoolSearchApiForm: GetOwnerAdminSettingsSchoolSearchApiForm =
  {
    keyword: '',
    limit: 1000,
    pageNo: 1,
  };
// 학교 검색 [응답]
export interface GetOwnerAdminSettingsSchoolSearchForm {
  data: GetOwnerAdminSettingsSchoolSearchFormData[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}
export interface GetOwnerAdminSettingsSchoolSearchFormData {
  oid: number;
  schoolName: string;
  businessNum?: string;
  type: string;
  schoolSub: string;
  zip: string;
  addr1: string;
  addr2: string;
  region1: string;
  region2: string;
  registDt: string;
  updateDt: string;
}

// 학교 추가 [요청]
export interface PostOwnerAdminSettingsSchoolSaveSchoolApiForm {
  schoolName: string;
  businessNum?: string;
  type: string;
  schoolSub: string | null;
  zip: string;
  addr1: string;
  addr2: string;
  region01: string;
  region02: string;
}
export const defaultPostOwnerAdminSettingsSchoolSaveSchoolApiForm: PostOwnerAdminSettingsSchoolSaveSchoolApiForm =
  {
    schoolName: '',
    // businessNum: '',
    type: '',
    schoolSub: '',
    zip: '',
    addr1: '',
    addr2: '',
    region01: '',
    region02: '',
  };

// 학교 수정 [요청]
export interface PutOwnerAdminSettingsSchoolSchoolsSchoolOidApiForm {
  schoolOid: number | null;
  schoolName: string;
  businessNum?: string;
  type: string;
  schoolSub: string | null;
  zip: string;
  addr1: string;
  addr2: string;
  region01: string;
  region02: string;
}
export const defaultPutOwnerAdminSettingsSchoolSchoolsOidApiForm: PutOwnerAdminSettingsSchoolSchoolsSchoolOidApiForm =
  {
    schoolOid: null,
    schoolName: '',
    // businessNum: '',
    type: '',
    schoolSub: '',
    zip: '',
    addr1: '',
    addr2: '',
    region01: '',
    region02: '',
  };

// 학교 등록 신청 목록 조회 (관리자용)
export interface GetOwnerAdminSettingsSchoolWaitingForm {
  oid: number;
  schoolOid: number;
  memberOid: number;
  schoolSub: string;
  registDt: string;
  updateDt: string;
  zip: string;
  addr1: string;
  addr2: string;
  roomTel: string;
  name: string;
  schoolName: string;
  memberId: string;
  schoolSubList: string[];
}
