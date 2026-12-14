
export interface GetStudentApiForm {


  schoolOid: string;
  schoolSub: string;
  year?: string;
  target?: string;
  name?: string;
  state?: string;
  limit?: string;
  pageNo?: string;


}

export const defaultGetStudentApiForm: GetStudentApiForm = {
  schoolOid: '',
  schoolSub: '',
  year: '',
  target: '',
  name: '',
  state: '',
  limit: '',
  pageNo: ''
}

export interface PostStudentApiForm {




  type: string;
  mode?: string;
  list: PostStudentApiFormList[];
}

export const defaultPostStudentApiForm: PostStudentApiForm = {
type: '',
mode: '',
list: []
}

export interface DeleteStudentApiForm {




  studentOid?: number | null[];
}

export const defaultDeleteStudentApiForm: DeleteStudentApiForm = {
studentOid: []
}

export interface PatchStudentApiForm {





}

export interface PostStudentRemoveCheckApiForm {




  studentOid?: number | null[];
}

export const defaultPostStudentRemoveCheckApiForm: PostStudentRemoveCheckApiForm = {
studentOid: []
}

export interface PostStudentRemoveCheckForm {
  isPossible?: string;
  message?: string;
  oid?: number | null[];
}

export interface GetStudentExcelApiForm {


  schoolOid: string;
  schoolSub: string;
  year?: string;
  target?: string;
  name?: string;
  state?: string;


}

export const defaultGetStudentExcelApiForm: GetStudentExcelApiForm = {
  schoolOid: '',
  schoolSub: '',
  year: '',
  target: '',
  name: '',
  state: ''
}

export interface PostStudentExcelApiForm {


  schoolOid: number | null;
  schoolSub: string;
  type: string;
  year: string;
  gradeList?: string[];

  file?: File | null;
  fileList?: File | null[];
}

export const defaultPostStudentExcelApiForm: PostStudentExcelApiForm = {
  schoolOid: null,
  schoolSub: '',
  type: '',
  year: '',
  gradeList: [],
file: null,
fileList: []
}

export interface PatchStudentOidHealthApiForm {
  oid: string | number;



  healthMemo?: string;
  caution?: string;
}

export const defaultPatchStudentOidHealthApiForm: PatchStudentOidHealthApiForm = {
  oid: '',
healthMemo: '',
caution: ''
}

export interface PatchStudentTransferApiForm {





}

export interface GetStudentCountApiForm {


  schoolOid: string;
  schoolSub: string;
  year?: string;
  target?: string;
  name?: string;
  state?: string;


}

export const defaultGetStudentCountApiForm: GetStudentCountApiForm = {
  schoolOid: '',
  schoolSub: '',
  year: '',
  target: '',
  name: '',
  state: ''
}


export interface PostStudentApiFormList {
  schoolOid: number | null;
  schoolSub: string;
  year: string;
  grade: string;
  className: string;
  stdNo: string;
  name: string;
  gender: string;
  tocareYn: boolean;
  specialYn: boolean;
  healthMemo?: string;
  caution?: string;
  stdidfyNo?: string;
}
