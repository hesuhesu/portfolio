export interface PostSymptomLogApiForm {
  schoolOid: number | null;
  diaryLogOid: number | null;
  symptomList: PostSymptomLogApiFormSymptomList[];
}

export const defaultPostSymptomLogApiForm: PostSymptomLogApiForm = {
  schoolOid: null,
  diaryLogOid: null,
  symptomList: [],
};

export interface PostSymptomLogForm {
  diaryLogOid?: number | null;
  symptomList?: PostSymptomLogFormSymptomList[];
}

export interface PatchSymptomLogOidContentApiForm {
  oid: string | number;

  symptom: string;
}

export const defaultPatchSymptomLogOidContentApiForm: PatchSymptomLogOidContentApiForm =
  {
    oid: '',
    symptom: '',
  };

export interface PatchSymptomLogOidContentForm {
  name?: string;
  oid?: number | null;
  symptomBaseOid?: number | null;
  symptomOid?: number | null;
}

export interface DeleteSymptomLogSymptomLogOidApiForm {
  symptomLogOid: string | number;

  schoolOid: number | null;
}

export const defaultDeleteSymptomLogSymptomLogOidApiForm: DeleteSymptomLogSymptomLogOidApiForm =
  {
    symptomLogOid: '',
    schoolOid: null,
  };

export interface PostSymptomLogApiFormSymptomList {
  oid: number | null;
  code: string;
  name: string;
  handwritingYn: string;
}

export interface PostSymptomLogFormSymptomList {
  name?: string;
  oid?: number | null;
  symptomBaseOid?: number | null;
  symptomOid?: number | null;
}
