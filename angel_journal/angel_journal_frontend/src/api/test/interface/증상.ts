export interface GetSymptomApiForm {
  schoolOid: number | null;
  symptomCategoryCode: string;
}

export const defaultGetSymptomApiForm: GetSymptomApiForm = {
  request: {
    schoolOid: null,
    symptomCategoryCode: '',
  },
};

export interface PostSymptomApiForm {
  schoolOid: number | null;
  symptomCategoryCode: string;
  list: PostSymptomApiFormList[];
}

export const defaultPostSymptomApiForm: PostSymptomApiForm = {
  schoolOid: null,
  symptomCategoryCode: '',
  list: [],
};

export interface GetSymptomAllApiForm {
  schoolOid: number | null;
}

export const defaultGetSymptomAllApiForm: GetSymptomAllApiForm = {
  schoolOid: null,
};

export interface DeleteSymptomOidApiForm {
  oid: string | number;

  schoolOid: number | null;
}

export const defaultDeleteSymptomOidApiForm: DeleteSymptomOidApiForm = {
  oid: '',
  schoolOid: null,
};

export interface PostSymptomApiFormList {
  oid?: number | null;
  orderNum: number | null;
  symptom: string;
}
