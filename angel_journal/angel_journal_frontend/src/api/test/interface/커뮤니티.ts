
export interface PutCommunityReplyOidApiForm {
  oid: string | number;



  oid: number | null;
  reply: string;
  secretYn?: number | null;
  files?: File | null[];
  deleteFileOids?: number | null[];
}

export const defaultPutCommunityReplyOidApiForm: PutCommunityReplyOidApiForm = {
  oid: '',
oid: null,
reply: '',
secretYn: null,
files: [],
deleteFileOids: []
}

export interface DeleteCommunityReplyOidApiForm {
  oid: string | number;




}

export const defaultDeleteCommunityReplyOidApiForm: DeleteCommunityReplyOidApiForm = {
  oid: ''
}

export interface GetCommunityQnaOidApiForm {
  oid: string | number;




}

export const defaultGetCommunityQnaOidApiForm: GetCommunityQnaOidApiForm = {
  oid: ''
}

export interface GetCommunityQnaOidForm {
  oid?: number | null;
  title?: string;
  content?: string;
  name?: string;
  id?: string;
  video?: string;
  hit?: number | null;
  flag?: string;
  method?: string;
  files?: GetCommunityQnaOidFormFiles[];
  registDt?: string;
  updateDt?: string;
  registMemoid?: number | null;
  updateMemoid?: number | null;
  isMine?: boolean;
  replyCount?: number | null;
  replies?: GetCommunityQnaOidFormReplies[];
  author?: GetCommunityQnaOidFormAuthor;
}

export interface PutCommunityQnaOidApiForm {
  oid: string | number;



  oid: number | null;
  title?: string;
  content?: string;
  video?: string;
  flag?: string;
  method?: string;
  files?: File | null[];
  deleteFileIndexes?: number | null[];
}

export const defaultPutCommunityQnaOidApiForm: PutCommunityQnaOidApiForm = {
  oid: '',
oid: null,
title: '',
content: '',
video: '',
flag: '',
method: '',
files: [],
deleteFileIndexes: []
}

export interface PostCommunityComIdReplyApiForm {
  comId: string | number;



  comId: number | null;
  parentReplyOid?: number | null;
  reply: string;
  secretYn?: number | null;
  files?: File | null[];
}

export const defaultPostCommunityComIdReplyApiForm: PostCommunityComIdReplyApiForm = {
  comId: '',
comId: null,
parentReplyOid: null,
reply: '',
secretYn: null,
files: []
}

export interface GetCommunityQnaApiForm {


  size?: number | null;
  type: string;


}

export const defaultGetCommunityQnaApiForm: GetCommunityQnaApiForm = {
  size: null,
  type: ''
}

export interface PostCommunityQnaApiForm {




  title: string;
  content: string;
  video?: string;
  flag?: string;
  method: string;
  files?: File | null[];
}

export const defaultPostCommunityQnaApiForm: PostCommunityQnaApiForm = {
title: '',
content: '',
video: '',
flag: '',
method: '',
files: []
}

export interface GetCommunityQnaListApiForm {


  keyword?: string;
  searchType?: string;
  showMyPostsOnly?: string;
  limit?: string;
  pageNo?: string;


}

export const defaultGetCommunityQnaListApiForm: GetCommunityQnaListApiForm = {
  keyword: '',
  searchType: '',
  showMyPostsOnly: '',
  limit: '',
  pageNo: ''
}

export interface GetCommunityNoticeOidApiForm {
  oid: string | number;




}

export const defaultGetCommunityNoticeOidApiForm: GetCommunityNoticeOidApiForm = {
  oid: ''
}

export interface GetCommunityNoticeOidForm {
  oid?: number | null;
  title?: string;
  content?: string;
  name?: string;
  id?: string;
  video?: string;
  hit?: number | null;
  flag?: string;
  files?: GetCommunityNoticeOidFormFiles[];
  registDt?: string;
  updateDt?: string;
  registMemoid?: number | null;
  updateMemoid?: number | null;
  isMine?: boolean;
  replyCount?: number | null;
  replies?: GetCommunityNoticeOidFormReplies[];
  author?: GetCommunityNoticeOidFormAuthor;
}

export interface GetCommunityNoticeListApiForm {


  keyword?: string;
  searchType?: string;
  limit?: string;
  pageNo?: string;


}

export const defaultGetCommunityNoticeListApiForm: GetCommunityNoticeListApiForm = {
  keyword: '',
  searchType: '',
  limit: '',
  pageNo: ''
}


export interface GetCommunityQnaOidFormFiles {
  oid?: number | null;
  fname?: string;
  originName?: string;
  fsize?: string;
  file?: string;
}


export interface GetCommunityQnaOidFormReplies {
  oid?: number | null;
  comId?: number | null;
  parentReplyOid?: number | null;
  reply?: string;
  id?: string;
  name?: string;
  auth?: string;
  secretYn?: number | null;
  fname?: string;
  fsize?: string;
  down?: number | null;
  registDt?: string;
  updateDt?: string;
  registMemoid?: number | null;
  updateMemoid?: number | null;
  isMine?: boolean;
  canView?: boolean;
  childReplies?: any[];
  files?: any[];
}


export interface GetCommunityQnaOidFormAuthorSchools {
  oid?: number | null;
  name?: string;
  businessNum?: string;
  schoolType?: string;
  schoolSubList?: string[];
  schoolSubOriginList?: string[];
  zip?: string;
  addr1?: string;
  addr2?: string;
  roomTel?: string;
  approvedYn?: string;
  adminYn?: string;
  adminWaitingYn?: string;
  adminName?: string[];
}


export interface GetCommunityQnaOidFormAuthor {
  name?: string;
  memberId?: string;
  memberOid?: number | null;
  authLevel?: string;
  level?: number | null;
  email?: string;
  tel?: string;
  adminMemo?: string;
  schools?: GetCommunityQnaOidFormAuthorSchools[];
}


export interface GetCommunityNoticeOidFormFiles {
  oid?: number | null;
  fname?: string;
  originName?: string;
  fsize?: string;
  file?: string;
}


export interface GetCommunityNoticeOidFormReplies {
  oid?: number | null;
  comId?: number | null;
  parentReplyOid?: number | null;
  reply?: string;
  id?: string;
  name?: string;
  auth?: string;
  secretYn?: number | null;
  fname?: string;
  fsize?: string;
  down?: number | null;
  registDt?: string;
  updateDt?: string;
  registMemoid?: number | null;
  updateMemoid?: number | null;
  isMine?: boolean;
  canView?: boolean;
  childReplies?: any[];
  files?: any[];
}


export interface GetCommunityNoticeOidFormAuthorSchools {
  oid?: number | null;
  name?: string;
  businessNum?: string;
  schoolType?: string;
  schoolSubList?: string[];
  schoolSubOriginList?: string[];
  zip?: string;
  addr1?: string;
  addr2?: string;
  roomTel?: string;
  approvedYn?: string;
  adminYn?: string;
  adminWaitingYn?: string;
  adminName?: string[];
}


export interface GetCommunityNoticeOidFormAuthor {
  name?: string;
  memberId?: string;
  memberOid?: number | null;
  authLevel?: string;
  level?: number | null;
  email?: string;
  tel?: string;
  adminMemo?: string;
  schools?: GetCommunityNoticeOidFormAuthorSchools[];
}
