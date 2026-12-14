// QnA 상세 조회 [응답]
export interface GetCommunityQnaOidForm {
  oid: number;
  title: string;
  content: string;
  name: string;
  id: string;
  video?: string;
  hit: number;
  flag: string;
  method: string;
  files: GetCommunityQnaOidFormFiles[];
  registDt: string;
  updateDt: string;
  registMemoid: number;
  updateMemoid: number;
  isMine: boolean;
  replyCount: number;
  replies: GetCommunityQnaOidFormReplies[];
  author: GetCommunityQnaOidFormAuthor;
}

export interface GetCommunityQnaOidFormFiles {
  oid: number;
  index: number;
  fname: string;
  originName: string;
  fsize: string;
  down: number;
  imgWidth?: number;
  imgHeight?: number;
  file: string;
}
export interface GetCommunityQnaOidFormAuthor {
  name: string;
  memberId: string;
  memberOid: number;
  level: string;
  email: string;
  tel: string;
  adminMemo?: string;
  schools: GetCommunityQnaOidFormAuthorSchools[];
}
export interface GetCommunityQnaOidFormAuthorSchools {
  schoolName: string;
  address: string;
  roomTel: string;
}
export interface GetCommunityQnaOidFormReplies {
  oid: number;
  comId: number;
  parentReplyOid: number;
  reply: string;
  id: string;
  name: string;
  auth: string;
  secretYn: number;
  files?: GetCommunityQnaOidFormReplyFiles[];
  fname?: string;
  fsize?: string;
  down?: number;
  registDt: string;
  updateDt: string;
  registMemoid: number;
  updateMemoid: number;
  isMine: boolean;
  canView?: boolean;
  childReplies: GetCommunityQnaOidFormReplies[];
}

export interface GetCommunityQnaOidFormReplyFiles {
  oid: number;
  fname: string;
  originName: string;
  fsize: string;
  file?: string;
}

// 최근 QnA 5개 조회 [응답]
export interface GetCommunityQnaForm {
  oid: number;
  title: string;
  registDt: string;
}

// QnA 목록 조회 [요청]
export interface GetCommunityQnaListApiForm {
  keyword: string;
  searchType: string;
  showMyPostsOnly: string;
  limit: number;
  pageNo: number;
  a?: number;
}
export const defaultGetCommunityQnaListApiForm: GetCommunityQnaListApiForm = {
  keyword: '',
  searchType: 'ALL',
  showMyPostsOnly: 'false',
  limit: 10,
  pageNo: 1,
};

// QnA 목록 조회 [응답: 데이터]
export interface GetCommunityQnaListFormData {
  oid: number;
  title: string;
  name: string;
  id: string;
  hit: number;
  flag: string;
  fileCount: number;
  replyCount: number;
  registDt: string;
  updateDt: string;
  registMemoid: number;
  isNew: boolean;
  method: string;
  answerStatus: string;
  isMine: boolean;
  author: GetCommunityQnaListFormAuthor;
}
export interface GetCommunityQnaListFormAuthor {
  name: string;
  memberId: string;
  memberOid: number;
  level: string;
  email: string;
  tel: string;
  adminMemo?: string;
  schools: GetCommunityQnaListFormAuthorSchools[];
}
export interface GetCommunityQnaListFormAuthorSchools {
  schoolName: string;
  address: string;
  roomTel: string;
}
// QnA 목록 조회 [응답: 래퍼]
export interface GetCommunityQnaListForm {
  data: GetCommunityQnaListFormData[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}

// 공지사항 상세 조회 [응답]
export interface GetCommunityNoticeOidForm {
  oid: number;
  title: string;
  content: string;
  name: string;
  id: string;
  video?: string;
  hit: number;
  flag: string;
  popupYn: string;
  popupStartAt: string;
  popupEndAt: string;
  popupPriority: number;
  files: GetCommunityNoticeOidFormFiles[];
  registDt: string;
  updateDt: string;
  registMemoid: number;
  updateMemoid: number;
  isMine: boolean;
  replyCount: number;
  replies: GetCommunityNoticeOidFormReplies[];
  author: GetCommunityNoticeOidFormAuthor;
}
export interface GetCommunityNoticeOidFormFiles {
  oid: number;
  index: number;
  fname: string;
  originName: string;
  fsize: string;
  down: number;
  imgWidth?: number;
  imgHeight?: number;
  file: string;
}
export interface GetCommunityNoticeOidFormReplies {
  oid: number;
  comId: number;
  parentReplyOid: number;
  reply: string;
  id: string;
  name: string;
  auth: string;
  secretYn: number;
  files?: GetCommunityNoticeOidFormReplyFiles[];
  fname?: string;
  fsize?: string;
  down?: number;
  registDt: string;
  updateDt: string;
  registMemoid: number;
  updateMemoid: number;
  isMine: boolean;
  canView?: boolean;
  childReplies: GetCommunityNoticeOidFormReplies[];
}

export interface GetCommunityNoticeOidFormReplyFiles {
  oid: number;
  fname: string;
  originName: string;
  fsize: string;
  file?: string;
}
export interface GetCommunityNoticeOidFormAuthor {
  name: string;
  memberId: string;
  level: string;
  email: string;
  tel: string;
  adminMemo?: string;
  schools: GetCommunityNoticeOidFormAuthorSchools[];
}
export interface GetCommunityNoticeOidFormAuthorSchools {
  schoolName: string;
  address: string;
  roomTel: string;
}

// 공지사항 목록 조회 [요청]
export interface GetCommunityNoticeListApiForm {
  keyword: string;
  searchType: string;
  limit: number;
  pageNo: number;
  popupYn?: string;
}
export const defaultGetCommunityNoticeListApiForm: GetCommunityNoticeListApiForm =
  {
    keyword: '',
    searchType: 'ALL',
    limit: 20,
    pageNo: 1,
  };
// 공지사항 목록 조회 [응답: 데이터]
export interface GetCommunityNoticeListFormData {
  oid: number;
  title: string;
  name: string;
  id: string;
  hit: number;
  flag: string;
  fileCount: number;
  replyCount: number;
  registDt: string; // ISO string
  updateDt: string; // ISO string
  registMemoid: number;
  isNew: boolean;
  isMine: boolean;
  popupYn: string;
  popupStartAt: string;
  popupEndAt: string;
  popupPriority: number;
  author: GetCommunityNoticeListFormAuthor;
}
export interface GetCommunityNoticeListFormAuthor {
  name: string;
  memberId: string;
  level: string;
  email: string;
  tel: string;
  adminMemo?: string;
  schools: GetCommunityNoticeListFormAuthorSchools[];
}
export interface GetCommunityNoticeListFormAuthorSchools {
  schoolName: string;
  address: string;
  roomTel: string;
}
// 공지사항 목록 조회 [응답: 래퍼]
export interface GetCommunityNoticeListForm {
  data: GetCommunityNoticeListFormData[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}

export interface GetCommunityPopupNoticeForm {
  oid: number;
  title: string;
  content: string;
  popupPriority: number;
}

// 댓글 생성 [요청]
export interface PostCommunityComIdReplyApiForm {
  comId: number | null;
  parentReplyOid?: number | null;
  reply: string;
  secretYn: number;
  files?: File[];
}
export const defaultPostCommunityComIdReplyApiForm: PostCommunityComIdReplyApiForm =
  {
    comId: null,
    parentReplyOid: null,
    reply: '',
    secretYn: 0, // 0: 공개, 1: 비밀댓글
    files: [],
  };

// QnA 생성 [요청]
export interface PostCommunityQnaApiForm {
  title: string;
  content: string;
  video?: string;
  flag: string;
  method: string;
  files: File[];
}
export const defaultPostCommunityQnaApiForm: PostCommunityQnaApiForm = {
  title: '',
  content: '',
  video: '',
  flag: '1',
  method: 'ETC',
  files: [],
};

// 댓글 수정 [요청]
export interface PutCommunityReplyOidApiForm {
  oid: number | null;
  reply: string;
  secretYn: number;
  files?: File[];
  deleteFileOids?: number[];
}
export const defaultPutCommunityReplyOidApiForm: PutCommunityReplyOidApiForm = {
  oid: null,
  reply: '',
  secretYn: 0, // 0: 공개, 1: 비밀댓글
  files: [],
  deleteFileOids: [],
};

// QnA 수정 [요청]
export interface PutCommunityQnaOidApiForm {
  oid: number | null;
  title: string;
  content: string;
  video?: string;
  flag: string;
  method?: string;
  files: File[];
  /** @deprecated deleteFileOids 권장 */
  deleteFileIndexes?: number[];
  deleteFileOids?: number[];
}
export const defaultPutCommunityQnaOidApiForm: PutCommunityQnaOidApiForm = {
  oid: null,
  title: '',
  content: '',
  video: '',
  flag: 'N', // N: 일반, A: 긴급
  method: undefined,
  files: [],
  deleteFileIndexes: [],
  deleteFileOids: [],
};
