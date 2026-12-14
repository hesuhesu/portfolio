// 도메인별 파일 목록 조회 [요청]
export interface GetFileApiForm {
  fileDomain: string;
  fileType: string;
  parentDomainOid: number | null;
}
export const defaultGetFileApiForm: GetFileApiForm = {
  fileDomain: '',
  fileType: '',
  parentDomainOid: null,
};

// 도메인별 파일 목록 조회 [응답]
export interface GetFileForm {
  oid: number;
  parentDomainOid: number;
  name: string;
  originName: string;
  path: string;
  registDt: string; // ISO 날짜 문자열 형태 (예: "2025-10-24T07:42:30.632Z")
  updateDt: string; // ISO 날짜 문자열
  type: string;
  file: string;
}

// 도메인별 파일 수정 [요청]
export interface PatchFileApiForm {
  fileDomain: string;
  fileType: string;
  fileOid: number | null;
  parentDomainOid: number | null;
  file: File | null;
}
export const defaultPatchFileApiForm: PatchFileApiForm = {
  fileDomain: '',
  fileType: '',
  fileOid: null,
  parentDomainOid: null,
  file: null,
};

// 도메인별 파일 업로드 [요청]
export interface PostFileApiForm {
  fileDomain: string;
  fileType: string;
  parentDomainOid: number | null;
  files: File[];
}
export const defaultPostFileApiForm: PostFileApiForm = {
  fileDomain: '',
  fileType: '',
  parentDomainOid: null,
  files: [],
};
