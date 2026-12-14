export interface PutOwnerAdminsettingsSchoolSchoolsSchoolOidApiForm {
  schoolOid: string | number;

  schoolName?: string;
  businessNum?: string;
  type?: string;
  schoolSub?: string;
  zip?: string;
  addr1?: string;
  addr2?: string;
  region01?: string;
  region02?: string;
}

export const defaultPutOwnerAdminsettingsSchoolSchoolsSchoolOidApiForm: PutOwnerAdminsettingsSchoolSchoolsSchoolOidApiForm =
  {
    schoolOid: '',
    schoolName: '',
    businessNum: '',
    type: '',
    schoolSub: '',
    zip: '',
    addr1: '',
    addr2: '',
    region01: '',
    region02: '',
  };

export interface PostOwnerAdminsettingsSchoolSaveSchoolApiForm {
  schoolName: string;
  businessNum?: string;
  type: string;
  schoolSub?: string;
  zip?: string;
  addr1: string;
  addr2?: string;
  region01?: string;
  region02?: string;
}

export const defaultPostOwnerAdminsettingsSchoolSaveSchoolApiForm: PostOwnerAdminsettingsSchoolSaveSchoolApiForm =
  {
    schoolName: '',
    businessNum: '',
    type: '',
    schoolSub: '',
    zip: '',
    addr1: '',
    addr2: '',
    region01: '',
    region02: '',
  };

export interface PostOwnerAdminsettingsSchoolDenyWaitingApiForm {
  oid: number | null[];
}

export const defaultPostOwnerAdminsettingsSchoolDenyWaitingApiForm: PostOwnerAdminsettingsSchoolDenyWaitingApiForm =
  {
    oid: [],
  };

export interface PostOwnerAdminsettingsSchoolAllowWaitingApiForm {
  oid: number | null[];
}

export const defaultPostOwnerAdminsettingsSchoolAllowWaitingApiForm: PostOwnerAdminsettingsSchoolAllowWaitingApiForm =
  {
    oid: [],
  };

export interface GetOwnerAdminsettingsSchoolSchoolOidApiForm {
  schoolOid: string | number;
}

export const defaultGetOwnerAdminsettingsSchoolSchoolOidApiForm: GetOwnerAdminsettingsSchoolSchoolOidApiForm =
  {
    schoolOid: '',
  };

export interface GetOwnerAdminsettingsSchoolSchoolOidForm {
  oid?: number | null;
  schoolName?: string;
  businessNum?: string;
  type?: string;
  schoolSub?: string;
  zip?: string;
  addr1?: string;
  addr2?: string;
  region01?: string;
  region02?: string;
  registDt?: string;
  updateDt?: string;
}

export interface GetOwnerAdminsettingsSchoolWaitingApiForm {
  keyword?: string;
}

export const defaultGetOwnerAdminsettingsSchoolWaitingApiForm: GetOwnerAdminsettingsSchoolWaitingApiForm =
  {
    keyword: '',
  };

export interface GetOwnerAdminsettingsSchoolSearchApiForm {
  keyword?: string;
  limit?: string;
  pageNo?: string;
}

export const defaultGetOwnerAdminsettingsSchoolSearchApiForm: GetOwnerAdminsettingsSchoolSearchApiForm =
  {
    keyword: '',
    limit: '',
    pageNo: '',
  };

export interface GetOwnerAdminsettingsSchoolSearchForm {
  data?: GetOwnerAdminsettingsSchoolSearchFormData[];
  totalCount?: number | null;
  currentPage?: number | null;
  totalPages?: number | null;
}

export interface GetOwnerAdminsettingsSchoolSearchFormData {
  oid?: number | null;
  schoolName?: string;
  businessNum?: string;
  type?: string;
  schoolSub?: string;
  zip?: string;
  addr1?: string;
  addr2?: string;
  region01?: string;
  region02?: string;
  registDt?: string;
  updateDt?: string;
}
