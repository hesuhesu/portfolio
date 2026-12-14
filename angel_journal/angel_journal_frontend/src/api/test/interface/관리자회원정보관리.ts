export interface PutOwnerAdminsettingsUserMembersMemberOidApiForm {
  memberOid: string | number;

  schoolList?: PutOwnerAdminsettingsUserMembersMemberOidApiFormSchoolList[];
  password?: string;
  email?: string;
  adminMemo?: string;
}

export const defaultPutOwnerAdminsettingsUserMembersMemberOidApiForm: PutOwnerAdminsettingsUserMembersMemberOidApiForm =
  {
    memberOid: '',
    schoolList: [],
    password: '',
    email: '',
    adminMemo: '',
  };

export interface GetOwnerAdminsettingsUserConfigAuthWayApiForm {}

export interface GetOwnerAdminsettingsUserConfigAuthWayForm {
  idx?: number | null;
  type?: string;
  authWay?: string;
  createdDt?: string;
  updatedDt?: string;
}

export interface PutOwnerAdminsettingsUserConfigAuthWayApiForm {
  authWay: string;
}

export const defaultPutOwnerAdminsettingsUserConfigAuthWayApiForm: PutOwnerAdminsettingsUserConfigAuthWayApiForm =
  {
    authWay: '',
  };

export interface PatchOwnerAdminsettingsUserMembersMemberOidRestoreApiForm {
  memberOid: string | number;
}

export const defaultPatchOwnerAdminsettingsUserMembersMemberOidRestoreApiForm: PatchOwnerAdminsettingsUserMembersMemberOidRestoreApiForm =
  {
    memberOid: '',
  };

export interface GetOwnerAdminsettingsUserSearchApiForm {
  keyword?: string;
  dbsts?: string;
  limit?: string;
  pageNo?: string;
}

export const defaultGetOwnerAdminsettingsUserSearchApiForm: GetOwnerAdminsettingsUserSearchApiForm =
  {
    keyword: '',
    dbsts: '',
    limit: '',
    pageNo: '',
  };

export interface GetOwnerAdminsettingsUserSearchForm {
  data?: GetOwnerAdminsettingsUserSearchFormData[];
  totalCount?: number | null;
  currentPage?: number | null;
  totalPages?: number | null;
}

export interface GetOwnerAdminsettingsUserMembersMemberOidLoginHistoryApiForm {
  memberOid: string | number;
}

export const defaultGetOwnerAdminsettingsUserMembersMemberOidLoginHistoryApiForm: GetOwnerAdminsettingsUserMembersMemberOidLoginHistoryApiForm =
  {
    memberOid: '',
  };

export interface GetOwnerAdminsettingsUserExcelDownloadApiForm {
  keyword?: string;
  dbsts?: string;
  limit?: string;
  pageNo?: string;
}

export const defaultGetOwnerAdminsettingsUserExcelDownloadApiForm: GetOwnerAdminsettingsUserExcelDownloadApiForm =
  {
    keyword: '',
    dbsts: '',
    limit: '',
    pageNo: '',
  };

export interface DeleteOwnerAdminsettingsUserMembersApiForm {
  memberOids: number | null[];
}

export const defaultDeleteOwnerAdminsettingsUserMembersApiForm: DeleteOwnerAdminsettingsUserMembersApiForm =
  {
    memberOids: [],
  };

export interface PutOwnerAdminsettingsUserMembersMemberOidApiFormSchoolList {
  schoolOid: number | null;
  schoolName?: string;
  businessNum?: string;
  adminYn?: string;
}

export interface GetOwnerAdminsettingsUserSearchFormDataSchoolList {
  oid?: number | null;
  schoolName?: string;
  businessNum?: string;
  region01?: string;
  adminYn?: string;
  approvedYn?: string;
  adminWaitingYn?: string;
}

export interface GetOwnerAdminsettingsUserSearchFormDataMenuInfo {
  upperMenu?: string;
  lowerMenu?: string;
}

export interface GetOwnerAdminsettingsUserSearchFormData {
  memberOid?: number | null;
  memberId?: string;
  memberName?: string;
  schoolName?: string;
  businessNum?: string;
  region01?: string;
  level?: number | null;
  tel?: string;
  loginCnt?: number | null;
  registDt?: string;
  loginStatus?: string;
  dbsts?: string;
  adminMemo?: string;
  email?: string;
  adminYn?: string;
  schoolList?: GetOwnerAdminsettingsUserSearchFormDataSchoolList[];
  bang1004MemberOid?: number | null;
  menuInfo?: GetOwnerAdminsettingsUserSearchFormDataMenuInfo;
}
