export interface GetAdminHealthMethodOidApiForm {
  oid: string | number;
}

export const defaultGetAdminHealthMethodOidApiForm: GetAdminHealthMethodOidApiForm =
  {
    oid: '',
  };

export interface GetAdminHealthMethodOidForm {
  oid?: number | null;
  mainSymptom?: string;
  title?: string;
  content?: string;
  memberOid?: number | null;
  memberName?: string;
  registDt?: string;
  updateDt?: string;
  schoolOid?: number | null;
}

export interface PutAdminHealthMethodOidApiForm {
  oid: string | number;

  mainSymptom: string;
  title: string;
  content: string;
  memberOid: number | null;
  schoolOid: number | null;
}

export const defaultPutAdminHealthMethodOidApiForm: PutAdminHealthMethodOidApiForm =
  {
    oid: '',
    mainSymptom: '',
    title: '',
    content: '',
    memberOid: null,
    schoolOid: null,
  };

export interface PutAdminHealthMethodOidForm {
  oid?: number | null;
  mainSymptom?: string;
  title?: string;
  content?: string;
  memberOid?: number | null;
  memberName?: string;
  registDt?: string;
  updateDt?: string;
  schoolOid?: number | null;
}

export interface DeleteAdminHealthMethodOidApiForm {
  oid: string | number;

  memberOid: string;
  schoolOid: string;
}

export const defaultDeleteAdminHealthMethodOidApiForm: DeleteAdminHealthMethodOidApiForm =
  {
    oid: '',
    memberOid: '',
    schoolOid: '',
  };

export interface GetAdminHealthMethodApiForm {
  schoolOid: number | null;
}

export const defaultGetAdminHealthMethodApiForm: GetAdminHealthMethodApiForm = {
  schoolOid: null,
};

export interface PostAdminHealthMethodApiForm {
  mainSymptom: string;
  title: string;
  content: string;
  memberOid: number | null;
  schoolOid: number | null;
}

export const defaultPostAdminHealthMethodApiForm: PostAdminHealthMethodApiForm =
  {
    mainSymptom: '',
    title: '',
    content: '',
    memberOid: null,
    schoolOid: null,
  };
