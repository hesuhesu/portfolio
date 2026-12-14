
export interface PutOwnerCommunityNoticeOidApiForm {
  oid: string | number;



  oid: number | null;
  title?: string;
  content?: string;
  video?: string;
  flag?: string;
  files?: File | null[];
  deleteFileIndexes?: number | null[];
}

export const defaultPutOwnerCommunityNoticeOidApiForm: PutOwnerCommunityNoticeOidApiForm = {
  oid: '',
oid: null,
title: '',
content: '',
video: '',
flag: '',
files: [],
deleteFileIndexes: []
}

export interface DeleteOwnerCommunityNoticeOidApiForm {
  oid: string | number;




}

export const defaultDeleteOwnerCommunityNoticeOidApiForm: DeleteOwnerCommunityNoticeOidApiForm = {
  oid: ''
}

export interface PostOwnerCommunityNoticeApiForm {




  title: string;
  content: string;
  video?: string;
  flag?: string;
  files?: File | null[];
}

export const defaultPostOwnerCommunityNoticeApiForm: PostOwnerCommunityNoticeApiForm = {
title: '',
content: '',
video: '',
flag: '',
files: []
}

export interface DeleteOwnerCommunityNoticeApiForm {


  oids: number | null[];


}

export const defaultDeleteOwnerCommunityNoticeApiForm: DeleteOwnerCommunityNoticeApiForm = {
  oids: []
}

export interface PatchOwnerCommunityQnaOidFlagApiForm {
  oid: string | number;



  oid: number | null;
  flag: string;
}

export const defaultPatchOwnerCommunityQnaOidFlagApiForm: PatchOwnerCommunityQnaOidFlagApiForm = {
  oid: '',
oid: null,
flag: ''
}

export interface PatchOwnerCommunityNoticeOidFlagApiForm {
  oid: string | number;



  oid: number | null;
  flag: string;
}

export const defaultPatchOwnerCommunityNoticeOidFlagApiForm: PatchOwnerCommunityNoticeOidFlagApiForm = {
  oid: '',
oid: null,
flag: ''
}

export interface DeleteOwnerCommunityQnaApiForm {


  oids: number | null[];


}

export const defaultDeleteOwnerCommunityQnaApiForm: DeleteOwnerCommunityQnaApiForm = {
  oids: []
}

export interface DeleteOwnerCommunityQnaOidApiForm {
  oid: string | number;




}

export const defaultDeleteOwnerCommunityQnaOidApiForm: DeleteOwnerCommunityQnaOidApiForm = {
  oid: ''
}
