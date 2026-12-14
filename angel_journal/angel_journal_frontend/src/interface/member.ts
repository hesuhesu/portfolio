import dayjs from 'dayjs';

// 내 정보 조회 [응답]
export interface GetMemberOidForm {
  oid: number;
  name: string;
  mobilePhone: string;
  email: string;
  bang1004MemberOid: number | null;
  schoolList: GetMemberOidFormSchoolList[];
}
export interface GetMemberOidFormSchoolList {
  oid: number;
  name: string;
  businessNum?: string;
  schoolType: string;
  schoolSubList: string[];
  zip: string;
  addr1: string;
  addr2: string;
  roomTel: string;
  adminYn: string;
  adminWaitingYn: string;
  approvdYn: string;
}

// 내 로그인 기록 [요청]
export interface GetMemberOidLoginLogApiForm {
  oid: number | null;
  startDate: string;
  endDate: string;
  limit: number;
  pageNo: number;
}
export const defaultGetMemberOidLoginLogApiForm: GetMemberOidLoginLogApiForm = {
  oid: null,
  startDate: dayjs().subtract(3, 'day').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
  limit: 50,
  pageNo: 1,
};
// 내 로그인 기록 [응답]
export interface GetMemberOidLoginLogForm {
  ip: string;
  region: string;
  date: string;
  browser: string;
}

// 소속 학교 정보 수정 [요청]
export interface PatchMemberOidSchoolApiForm {
  oid: number | null; // 유저 id
  beforeSchoolOid: number | null;
  schoolOid: number | null;
  schoolType: string;
  schoolSubList: string[];
  zip: string;
  addr1: string;
  addr2: string;
  roomTel: string;
  schoolName: string;
  businessNum?: string;
  subList: string[];
}
export const defaultPatchMemberOidSchoolApiForm: PatchMemberOidSchoolApiForm = {
  oid: null,
  beforeSchoolOid: null,
  schoolOid: null,
  schoolType: '',
  schoolSubList: [],
  zip: '',
  addr1: '',
  addr2: '',
  roomTel: '',
  schoolName: '',
  // businessNum: '',
  subList: [],
};

// 유저 정보 수정 [요청]
export interface PatchMemberOidApiForm {
  oid: number | null; // 유저 id
  name: string;
  mobilePhone: string;
  email: string;
  newPassword?: string;
  newPassword2?: string;
}
export const defaultPatchMemberOidApiForm: PatchMemberOidApiForm = {
  oid: null,
  name: '',
  mobilePhone: '',
  email: '',
  newPassword: '',
  newPassword2: '',
};

// 소속 학교 추가 [요청]
export interface PostMemberOidSchoolApiForm {
  oid: number | null; // 유저 id
  beforeSchoolOid: number | null;
  schoolOid: number | null;
  schoolType: string;
  schoolSubList: string[];
  zip: string;
  addr1: string;
  addr2: string;
  roomTel: string;
  schoolName: string;
  businessNum?: string;
  subList: string[];
}
export const defaultPostMemberOidSchoolApiForm: PostMemberOidSchoolApiForm = {
  oid: null,
  beforeSchoolOid: null,
  schoolOid: null,
  schoolType: '',
  schoolSubList: [],
  zip: '',
  addr1: '',
  addr2: '',
  roomTel: '',
  schoolName: '',
  // businessNum: '',
  subList: [],
};

export interface GetMemberMainExcelOptionForm {
  oid: number;
  memberOid: number;
  personnel: 'CUSTOM' | '20' | '30' | '60' | string;
  entryTimeYn: 'Y' | 'N' | string;
  treaterYn: 'Y' | 'N' | string;
  workerYn: 'Y' | 'N' | string;
  approvalCount: '0' | '2' | '3' | string;
  approvalFirst?: string;
  approvalSecond?: string;
  approvalThird?: string;
}

export interface PatchMemberMainExcelOptionApiForm {
  personnel: 'CUSTOM' | '20' | '30' | '60' | string;
  entryTimeYn: 'Y' | 'N' | string;
  treaterYn: 'Y' | 'N' | string;
  workerYn: 'Y' | 'N' | string;
  approvalCount: '0' | '2' | '3' | string;
  approvalFirst?: string;
  approvalSecond?: string;
  approvalThird?: string;
}
