/**
 * 공지사항 아이템 인터페이스
 */
export interface NoticeItem {
  noticesId: number;
  authorId: number;
  authorName: string;
  createdAt: string;
  title: string;
  content: string;
  viewCount: number;
  updatedAt: string;
  excludeStaff?: boolean;
}

/**
 * NoticeModalInner 컴포넌트 Props
 */
export interface NoticeModalInnerProps {
  notices: NoticeItem[];
  onComplete: () => void;
}

/**
 * 읽음 상태 관리 객체
 */
export interface ReadStates {
  [noticesId: number]: boolean;
}

/** 공지 댓글 본문(백엔드 NoticesCommentData) */
export interface NoticesCommentData {
  noticesCommentId: number;
  noticesId: number;
  authorId: number;
  content: string;
  createdAt: string;
  /** 수정 이력 없으면 null */
  updatedAt: string | null;
  isDeleted?: boolean;
  deletedAt?: string | null;
  franchiseId: number;
}

/** 공지 댓글 작성자 부가 정보 */
export interface CommentAuthorData {
  userId: number;
  loginId: string;
  /** API: `작성자` | `관리자` 등 화면용 라벨(백엔드 정의 따름) */
  role: string;
}

/** 공지 댓글 목록 API 한 행 */
export interface GetNoticesCommentRes {
  noticesCommentData: NoticesCommentData;
  commentAuthorData: CommentAuthorData;
}

/** 공지 댓글 작성 요청 본문 */
export interface CreateNoticesCommentReqBody {
  noticesId: number;
  franchiseId: number;
  content: string;
}

/** 공지 댓글 수정 요청 본문 */
export interface UpdateNoticesCommentReqBody {
  noticesCommentId: number;
  content: string;
}

/** 공지 댓글 삭제 요청 본문 */
export interface DeleteNoticesCommentReqBody {
  noticesCommentId: number;
}
