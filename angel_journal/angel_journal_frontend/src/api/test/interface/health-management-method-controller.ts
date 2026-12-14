export interface GetHealthManagementMethodOidApiForm {
  oid: string | number;
}

export const defaultGetHealthManagementMethodOidApiForm: GetHealthManagementMethodOidApiForm =
  {
    oid: '',
  };

export interface GetHealthManagementMethodOidForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  method?: string;
  teacherName?: string;
  registDt?: string;
  updateDt?: string;
  signFileOid?: number | null;
  signFileType?: string;
}

export interface PutHealthManagementMethodOidApiForm {
  oid: string | number;

  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  method?: string;
}

export const defaultPutHealthManagementMethodOidApiForm: PutHealthManagementMethodOidApiForm =
  {
    oid: '',
    grade: '',
    className: '',
    name: '',
    symptom: '',
    treatment: '',
    method: '',
  };

export interface PutHealthManagementMethodOidForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  method?: string;
  teacherName?: string;
  registDt?: string;
  updateDt?: string;
  signFileOid?: number | null;
  signFileType?: string;
}

export interface GetHealthManagementMethodApiForm {
  diaryLogOid: number | null;
}

export const defaultGetHealthManagementMethodApiForm: GetHealthManagementMethodApiForm =
  {
    diaryLogOid: null,
  };

export interface GetHealthManagementMethodForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  method?: string;
  teacherName?: string;
  registDt?: string;
  updateDt?: string;
  signFileOid?: number | null;
  signFileType?: string;
}

export interface PostHealthManagementMethodApiForm {
  diaryLogOid: number | null;
}

export const defaultPostHealthManagementMethodApiForm: PostHealthManagementMethodApiForm =
  {
    diaryLogOid: null,
  };

export interface PostHealthManagementMethodForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  method?: string;
  teacherName?: string;
  registDt?: string;
  updateDt?: string;
  signFileOid?: number | null;
  signFileType?: string;
}
