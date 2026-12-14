
export interface GetFileApiForm {


  fileDomain: string;
  fileType: string;
  parentDomainOid: string;


}

export const defaultGetFileApiForm: GetFileApiForm = {
  fileDomain: '',
  fileType: '',
  parentDomainOid: ''
}

export interface PostFileApiForm {


  fileDomain: string;
  fileType: string;
  fileOid?: string;
  parentDomainOid: string;

  files: File | null[];
}

export const defaultPostFileApiForm: PostFileApiForm = {
  fileDomain: '',
  fileType: '',
  fileOid: '',
  parentDomainOid: '',
files: []
}

export interface DeleteFileApiForm {


  fileDomain: string;
  oid: number | null;


}

export const defaultDeleteFileApiForm: DeleteFileApiForm = {
  fileDomain: '',
  oid: null
}

export interface PatchFileApiForm {


  fileDomain: string;
  fileType: string;
  fileOid: string;
  parentDomainOid: string;

  file: File | null;
}

export const defaultPatchFileApiForm: PatchFileApiForm = {
  fileDomain: '',
  fileType: '',
  fileOid: '',
  parentDomainOid: '',
file: null
}

export interface GetFileTemplateApiForm {


  type: string;


}

export const defaultGetFileTemplateApiForm: GetFileTemplateApiForm = {
  type: ''
}

export interface GetFileDownloadOidApiForm {
  oid: string | number;

  fileDomain: string;


}

export const defaultGetFileDownloadOidApiForm: GetFileDownloadOidApiForm = {
  oid: '',
  fileDomain: ''
}

export interface GetFileCommonApiForm {


  type: string;


}

export const defaultGetFileCommonApiForm: GetFileCommonApiForm = {
  type: ''
}
