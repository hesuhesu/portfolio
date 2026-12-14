export interface GetExternalPersonApiForm {
  schoolOid: string;
  schoolSub: string;
  type?: string;
}

export const defaultGetExternalPersonApiForm: GetExternalPersonApiForm = {
  schoolOid: '',
  schoolSub: '',
  type: '',
};

export interface PostExternalPersonApiForm {
  schoolOid: number | null;
  schoolSub: string;
  year: string;
  grade?: string;
  className?: string;
  name: string;
  tocareYn?: string;
  specialYn?: string;
  gender: string;
  healthMemo?: string;
  caution?: string;
  note?: string;
  type: string;
}

export const defaultPostExternalPersonApiForm: PostExternalPersonApiForm = {
  schoolOid: null,
  schoolSub: '',
  year: '',
  grade: '',
  className: '',
  name: '',
  tocareYn: '',
  specialYn: '',
  gender: '',
  healthMemo: '',
  caution: '',
  note: '',
  type: '',
};

export interface PostExternalPersonForm {
  oid?: number | null;
  name?: string;
}

export interface PatchExternalPersonOidHealthApiForm {
  oid: string | number;

  healthMemo?: string;
  caution?: string;
}

export const defaultPatchExternalPersonOidHealthApiForm: PatchExternalPersonOidHealthApiForm =
  {
    oid: '',
    healthMemo: '',
    caution: '',
  };
