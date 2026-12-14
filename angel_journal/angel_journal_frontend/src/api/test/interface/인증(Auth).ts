export interface PutAuthPwApiForm {
  password: string;
  password2: string;
  token: string;
}

export const defaultPutAuthPwApiForm: PutAuthPwApiForm = {
  password: '',
  password2: '',
  token: '',
};

export interface PostAuthSignUpApiForm {
  bang1004MemberOid: number | null;
  schoolOid: number | null;
  zip: string;
  addr1: string;
  addr2?: string;
  roomTel?: string;
  schoolSubList?: string[];
  bang1004Id: string;
  bang1004Pw: string;
  ilg1004Id?: string;
  ilg1004Pw?: string;
  privacyAgreeYn?: string;
}

export const defaultPostAuthSignUpApiForm: PostAuthSignUpApiForm = {
  bang1004MemberOid: null,
  schoolOid: null,
  zip: '',
  addr1: '',
  addr2: '',
  roomTel: '',
  schoolSubList: [],
  bang1004Id: '',
  bang1004Pw: '',
  ilg1004Id: '',
  ilg1004Pw: '',
  privacyAgreeYn: '',
};

export interface PostAuthSignInApiForm {
  id: string;
  password: string;
  logYn: string;
}

export const defaultPostAuthSignInApiForm: PostAuthSignInApiForm = {
  id: '',
  password: '',
  logYn: '',
};

export interface PostAuthSignInForm {
  oid?: number | null;
  bang1004MemberOid?: number | null;
  name?: string;
  schoolList?: PostAuthSignInFormSchoolList[];
  accessToken?: string;
  approvedYn?: string;
  authLevel?: string;
  dbsts?: string;
  encodedId?: string;
  encodedPw?: string;
}

export interface PostAuthReissueApiForm {}

export interface PostAuthReissueForm {
  accessToken?: string;
}

export interface PostAuthOriginCheckApiForm {
  id: string;
  password: string;
  schoolOid: number | null;
}

export const defaultPostAuthOriginCheckApiForm: PostAuthOriginCheckApiForm = {
  id: '',
  password: '',
  schoolOid: null,
};

export interface PostAuthIdCheckApiForm {
  memberId: string;
}

export const defaultPostAuthIdCheckApiForm: PostAuthIdCheckApiForm = {
  memberId: '',
};

export interface PostAuthIdCheckForm {
  memberId?: string;
  isDuplicate?: boolean;
}

export interface PostAuthFindPwPhoneApiForm {
  id: string;
  name: string;
  phoneNumber: string;
  phoneCode: string;
}

export const defaultPostAuthFindPwPhoneApiForm: PostAuthFindPwPhoneApiForm = {
  id: '',
  name: '',
  phoneNumber: '',
  phoneCode: '',
};

export interface PostAuthFindPwPhoneForm {
  token?: string;
}

export interface PostAuthFindPwEmailApiForm {
  id: string;
  name: string;
  email: string;
  emailCode: string;
}

export const defaultPostAuthFindPwEmailApiForm: PostAuthFindPwEmailApiForm = {
  id: '',
  name: '',
  email: '',
  emailCode: '',
};

export interface PostAuthFindPwEmailForm {
  token?: string;
}

export interface PostAuthFindIdPhoneApiForm {
  name: string;
  phoneNumber: string;
  phoneCode: string;
}

export const defaultPostAuthFindIdPhoneApiForm: PostAuthFindIdPhoneApiForm = {
  name: '',
  phoneNumber: '',
  phoneCode: '',
};

export interface PostAuthFindIdPhoneForm {
  id?: string;
}

export interface PostAuthFindIdEmailApiForm {
  name: string;
  email: string;
  emailCode: string;
}

export const defaultPostAuthFindIdEmailApiForm: PostAuthFindIdEmailApiForm = {
  name: '',
  email: '',
  emailCode: '',
};

export interface PostAuthFindIdEmailForm {
  id?: string;
}

export interface PostAuthDecodeApiForm {
  text: string;
}

export const defaultPostAuthDecodeApiForm: PostAuthDecodeApiForm = {
  text: '',
};

export interface PostAuth1004bangCheckApiForm {
  id: string;
  password: string;
}

export const defaultPostAuth1004bangCheckApiForm: PostAuth1004bangCheckApiForm =
  {
    id: '',
    password: '',
  };

export interface PostAuth1004bangCheckForm {
  bang1004MemberOid?: number | null;
  memberId?: string;
}

export interface GetAuthOriginRequireCheckApiForm {
  schoolOid: number | null;
}

export const defaultGetAuthOriginRequireCheckApiForm: GetAuthOriginRequireCheckApiForm =
  {
    schoolOid: null,
  };

export interface GetAuthOriginRequireCheckForm {
  isRequire?: string;
}

export interface GetAuthKeyApiForm {}

export interface GetAuthAuthWayApiForm {}

export interface GetAuthAuthWayForm {
  idx?: number | null;
  type?: string;
  authWay?: string;
  createdDt?: string;
  updatedDt?: string;
}

export interface PostAuthSignInFormSchoolList {
  oid?: number | null;
  schoolName?: string;
  type?: string;
  schoolSub?: string;
  mySchoolSubList?: string[];
  businessNum?: string;
  zip?: string;
  addr1?: string;
  addr2?: string;
  memo1Name?: string;
  memo2Name?: string;
  memo3Name?: string;
  memo4Name?: string;
  region01?: string;
  region02?: string;
  paidYn?: string;
  caution?: string;
  roomTel?: string;
  adminYn?: string;
  approvedYn?: string;
}
