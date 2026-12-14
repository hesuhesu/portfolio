export interface GetWorkerApiForm {
  schoolOid: string;
  year?: string;
  target?: string;
  name?: string;
  state?: string;
  limit?: string;
  pageNo?: string;
}

export const defaultGetWorkerApiForm: GetWorkerApiForm = {
  schoolOid: '',
  year: '',
  target: '',
  name: '',
  state: '',
  limit: '',
  pageNo: '',
};

export interface PostWorkerApiForm {
  list: PostWorkerApiFormList[];
}

export const defaultPostWorkerApiForm: PostWorkerApiForm = {
  list: [],
};

export interface DeleteWorkerApiForm {
  workerOid: number | null[];
}

export const defaultDeleteWorkerApiForm: DeleteWorkerApiForm = {
  workerOid: [],
};

export interface PatchWorkerApiForm {}

export interface PostWorkerOnlyApiForm {
  schoolOid?: number | null;
  category: string;
  idfyNo?: string;
  name: string;
  gender: string;
  tocareYn: boolean;
  year: string;
  caution?: string;
  healthMemo?: string;
  grade?: string;
  className?: string;
  department?: string;
  type: number | null;
}

export const defaultPostWorkerOnlyApiForm: PostWorkerOnlyApiForm = {
  schoolOid: null,
  category: '',
  idfyNo: '',
  name: '',
  gender: '',
  tocareYn: false,
  year: '',
  caution: '',
  healthMemo: '',
  grade: '',
  className: '',
  department: '',
  type: null,
};

export interface GetWorkerExcelApiForm {
  schoolOid: string;
  year?: string;
  target?: string;
  name?: string;
  state?: string;
}

export const defaultGetWorkerExcelApiForm: GetWorkerExcelApiForm = {
  schoolOid: '',
  year: '',
  target: '',
  name: '',
  state: '',
};

export interface PostWorkerExcelApiForm {
  schoolOid: number | null;
  year: string;

  file: File | null;
}

export const defaultPostWorkerExcelApiForm: PostWorkerExcelApiForm = {
  schoolOid: null,
  year: '',
  file: null,
};

export interface PatchWorkerOidHealthApiForm {
  oid: string | number;

  healthMemo?: string;
  caution?: string;
}

export const defaultPatchWorkerOidHealthApiForm: PatchWorkerOidHealthApiForm = {
  oid: '',
  healthMemo: '',
  caution: '',
};

export interface GetWorkerCountApiForm {
  schoolOid: string;
  year?: string;
  target?: string;
  name?: string;
  state?: string;
}

export const defaultGetWorkerCountApiForm: GetWorkerCountApiForm = {
  schoolOid: '',
  year: '',
  target: '',
  name: '',
  state: '',
};

export interface PostWorkerApiFormList {
  schoolOid?: number | null;
  category: string;
  idfyNo?: string;
  name: string;
  gender: string;
  tocareYn: boolean;
  year: string;
  caution?: string;
  healthMemo?: string;
  grade?: string;
  className?: string;
  department?: string;
  type: number | null;
}
