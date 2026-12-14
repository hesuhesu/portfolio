export interface PostMemberOidSchoolApiForm {
  oid: string | number;

  schoolOid: number | null;
  schoolType: string;
  schoolSubList?: string[];
  zip: string;
  addr1: string;
  addr2?: string;
  roomTel?: string;
}

export const defaultPostMemberOidSchoolApiForm: PostMemberOidSchoolApiForm = {
  oid: '',
  schoolOid: null,
  schoolType: '',
  schoolSubList: [],
  zip: '',
  addr1: '',
  addr2: '',
  roomTel: '',
};

export interface PostMemberOidSchoolForm {
  schoolOid?: number | null;
  schoolType?: string;
  schoolSubList?: string[];
  zip?: string;
  addr1?: string;
  addr2?: string;
  roomTel?: string;
  adminYn?: string;
  approvedYn?: string;
}

export interface PatchMemberOidSchoolApiForm {
  oid: string | number;

  beforeSchoolOid?: number | null;
  schoolOid: number | null;
  schoolType: string;
  schoolSubList?: string[];
  zip: string;
  addr1: string;
  addr2?: string;
  roomTel?: string;
}

export const defaultPatchMemberOidSchoolApiForm: PatchMemberOidSchoolApiForm = {
  oid: '',
  beforeSchoolOid: null,
  schoolOid: null,
  schoolType: '',
  schoolSubList: [],
  zip: '',
  addr1: '',
  addr2: '',
  roomTel: '',
};

export interface PatchMemberOidSchoolForm {
  schoolOid?: number | null;
  schoolType: string;
  schoolSubList?: string[];
  zip: string;
  addr1: string;
  addr2?: string;
  roomTel?: string;
}

export interface PostMemberOidSchoolOutApiForm {
  oid: string | number;

  schoolOid: number | null;
}

export const defaultPostMemberOidSchoolOutApiForm: PostMemberOidSchoolOutApiForm =
  {
    oid: '',
    schoolOid: null,
  };

export interface PostMemberOidQuitApiForm {
  oid: string | number;

  feedback: string;
}

export const defaultPostMemberOidQuitApiForm: PostMemberOidQuitApiForm = {
  oid: '',
  feedback: '',
};

export interface PostMemberSignOutApiForm {}

export interface GetMemberOidApiForm {
  oid: string | number;
}

export const defaultGetMemberOidApiForm: GetMemberOidApiForm = {
  oid: '',
};

export interface GetMemberOidForm {
  oid?: number | null;
  name?: string;
  mobilePhone?: string;
  email?: string;
  bang1004MemberOid?: number | null;
  memberId?: string;
  authLevel?: string;
  level?: number | null;
  adminMemo?: string;
  schoolList?: GetMemberOidFormSchoolList[];
}

export interface PatchMemberOidApiForm {
  oid: string | number;

  name?: string;
  mobilePhone?: string;
  email?: string;
  newPassword?: string;
  newPassword2?: string;
}

export const defaultPatchMemberOidApiForm: PatchMemberOidApiForm = {
  oid: '',
  name: '',
  mobilePhone: '',
  email: '',
  newPassword: '',
  newPassword2: '',
};

export interface PatchMemberOidForm {
  name?: string;
  mobilePhone?: string;
  email?: string;
}

export interface PatchMemberOidAdminMemoApiForm {
  oid: string | number;

  adminMemo?: string;
}

export const defaultPatchMemberOidAdminMemoApiForm: PatchMemberOidAdminMemoApiForm =
  {
    oid: '',
    adminMemo: '',
  };

export interface PatchMemberPasswordResetApiForm {
  memberOid: number | null;
  newPassword: string;
}

export const defaultPatchMemberPasswordResetApiForm: PatchMemberPasswordResetApiForm =
  {
    memberOid: null,
    newPassword: '',
  };

export interface GetMemberOidLoginLogApiForm {
  oid: string | number;

  startDate?: string;
  endDate?: string;
  limit?: string;
  pageNo?: string;
}

export const defaultGetMemberOidLoginLogApiForm: GetMemberOidLoginLogApiForm = {
  oid: '',
  startDate: '',
  endDate: '',
  limit: '',
  pageNo: '',
};

export interface GetMemberOidFormSchoolList {
  oid?: number | null;
  name?: string;
  businessNum?: string;
  schoolType?: string;
  schoolSubList?: string[];
  schoolSubOriginList?: string[];
  zip?: string;
  addr1?: string;
  addr2?: string;
  roomTel?: string;
  approvedYn?: string;
  adminYn?: string;
  adminWaitingYn?: string;
  adminName?: string[];
}
