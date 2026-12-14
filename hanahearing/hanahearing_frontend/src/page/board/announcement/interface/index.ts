import dayjs from 'dayjs';

export interface BoardData {
  noticesId: number;
  resourcesId: number;
  inquiryId: number;
  authorId: number;
  authorName: string;
  viewCount: number;
  commentCount: number;
  title: string;
  content: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  confirmedCount?: number;
  unconfirmedCount?: number;
  excludeStaff?: boolean;
  /** 공지 구분 (NoticeCategory enum 이름) */
  category?: string | null;
  /** 공지 대상 가맹구분: HANA / CARE / ALL */
  targetBrand?: string | null;
}

export interface ConfirmerData {
  franchiseId?: number;
  userId: number;
  userName: string;
  role: string;
  roleLabel: string;
  confirmedAt: string;
}

export interface FranchiseConfirmationData {
  franchiseId: number;
  centerName: string;
  confirmedAt?: string;
  confirmedByUserName?: string;
  isOwnerConfirmed?: boolean;
  confirmers?: ConfirmerData[];
}

export interface CommonFile {
  fileKey: string;
  fileUrl: string;
  fileOrgName: string;
}

export interface GetBoardNoticeNoticesIdForm {
  boardData: BoardData;
  commonFilesList: CommonFile[];
  confirmedFranchiseList?: FranchiseConfirmationData[];
  unconfirmedFranchiseList?: FranchiseConfirmationData[];
}

// Post

export interface PostBoardNoticeListApiForm {
  limit: string;
  pageNo: number;
  keyword: string;
  keyword2: string;
  startAt: string;
  endAt: string;
  /** NoticeCategory 필터 — 빈 문자열이면 전체 */
  category?: string;
  /** 목록 탭 대상 가맹구분 — 빈 문자열이면 전체 탭(ALL+본인브랜드 / 본부는 ALL), HANA/CARE만 전달 */
  targetBrand?: string;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultPostBoardNoticeListApiForm: PostBoardNoticeListApiForm = {
  limit: '10',
  pageNo: 1,
  keyword: '',
  keyword2: '',
  startAt: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
  endAt: dayjs().format('YYYY-MM-DD'),
  category: '',
  targetBrand: '',
  sortBy: null,
  sortDir: null,
};

export interface PostBoardNoticeListForm {
  boardDataList: BoardData[];
  totalCount: number;
  pageNo?: number;
  limit?: number;
  totalPages?: number;
}

/** GET /api/board/notice/auth 응답 result */
export interface GetBoardNoticeCreateAuthResult {
  isAuth: boolean;
}

export interface PostBoardNoticeApiForm {
  title: string;
  content: string;
  fileList?: File[];
  excludeStaff?: boolean | string;
  /** 가맹(직영) 게시 시 선택 가맹점 — 본부 작성 시 생략 */
  franchiseId?: number | null;
  /** NoticeCategory enum 문자열 */
  category?: string;
  /** 공지 대상 가맹구분: HANA / CARE / ALL */
  targetBrand?: string;
}
export const defaultPostBoardNoticeApiForm: PostBoardNoticeApiForm = {
  title: '',
  content: '',
  fileList: [],
  excludeStaff: 'false',
  franchiseId: undefined,
  category: '',
  targetBrand: 'ALL',
};
export interface PutBoardNoticeApiForm {
  noticesId: number;
  title: string;
  content: string;
  deleteFileKeyList: string[];
  fileList: File[];
  excludeStaff?: boolean | string;
  /** NoticeCategory enum 문자열 */
  category?: string;
  /** 공지 대상 가맹구분: HANA / CARE / ALL */
  targetBrand?: string;
  /** 수정 화면 작성일시 표시용 (전송하지 않음) */
  createdAt?: string;
}
export const defaultPutBoardNoticeApiForm: PutBoardNoticeApiForm = {
  noticesId: 0,
  title: '',
  content: '',
  deleteFileKeyList: [],
  fileList: [],
  excludeStaff: 'false',
  category: '',
  targetBrand: 'ALL',
};
