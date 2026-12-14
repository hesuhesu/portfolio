export interface GetOwnerRoomSearchApiForm {
  targets: string;
  gender: string;
  region?: string;
  regionKeyword?: string;
  startDate: string;
  endDate: string;
  useGender: boolean;
}

export const defaultGetOwnerRoomSearchApiForm: GetOwnerRoomSearchApiForm = {
  targets: '',
  gender: '',
  region: '',
  regionKeyword: '',
  startDate: '',
  endDate: '',
  useGender: false,
};

export interface GetOwnerRoomSearchForm {
  symptomCategories?: GetOwnerRoomSearchFormSymptomCategories[];
  data?: GetOwnerRoomSearchFormData[];
  summary?: GetOwnerRoomSearchFormSummary[];
  schoolCount?: number | null;
  maleStudentCount?: number | null;
  femaleStudentCount?: number | null;
  useGender?: boolean;
}

export interface GetOwnerRoomExcelDownloadApiForm {
  targets: string;
  gender: string;
  region?: string;
  regionKeyword?: string;
  startDate: string;
  endDate: string;
  useGender: boolean;
}

export const defaultGetOwnerRoomExcelDownloadApiForm: GetOwnerRoomExcelDownloadApiForm =
  {
    targets: '',
    gender: '',
    region: '',
    regionKeyword: '',
    startDate: '',
    endDate: '',
    useGender: false,
  };

export interface GetOwnerRoomSearchFormSymptomCategories {
  code?: string;
  codeValue?: string;
}

export interface GetOwnerRoomSearchFormDataData {
  gender?: string;
  total?: number | null;
  g?: number | null;
  l?: number | null;
  m?: number | null;
  a?: number | null;
  b?: number | null;
  p?: number | null;
  k?: number | null;
  e?: number | null;
  h?: number | null;
  c?: number | null;
  i?: number | null;
  j?: number | null;
  n?: number | null;
  o?: number | null;
  f?: number | null;
  d?: number | null;
  A?: number | null;
  B?: number | null;
  C?: number | null;
  D?: number | null;
  E?: number | null;
  F?: number | null;
  G?: number | null;
  H?: number | null;
  I?: number | null;
  J?: number | null;
  K?: number | null;
  L?: number | null;
  M?: number | null;
  N?: number | null;
  O?: number | null;
  P?: number | null;
}

export interface GetOwnerRoomSearchFormData {
  targetType?: string;
  data?: GetOwnerRoomSearchFormDataData[];
}

export interface GetOwnerRoomSearchFormSummary {
  gender?: string;
  total?: number | null;
  g?: number | null;
  l?: number | null;
  m?: number | null;
  a?: number | null;
  b?: number | null;
  p?: number | null;
  k?: number | null;
  e?: number | null;
  h?: number | null;
  c?: number | null;
  i?: number | null;
  j?: number | null;
  n?: number | null;
  o?: number | null;
  f?: number | null;
  d?: number | null;
  A?: number | null;
  B?: number | null;
  C?: number | null;
  D?: number | null;
  E?: number | null;
  F?: number | null;
  G?: number | null;
  H?: number | null;
  I?: number | null;
  J?: number | null;
  K?: number | null;
  L?: number | null;
  M?: number | null;
  N?: number | null;
  O?: number | null;
  P?: number | null;
}
