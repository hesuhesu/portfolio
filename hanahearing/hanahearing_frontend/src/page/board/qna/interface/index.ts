import dayjs from 'dayjs';

//QnA

export interface QnAListForm {
  boardDataList: QnAData[];
  totalCount: number;
  pageNo?: number;
  limit?: number;
  totalPages?: number;
}

export interface QnAData {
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
}

export interface QnAListApiForm {
  franchiseId: number | null; // -1 = 전체
  limit: number;
  pageNo: number;
  keyword: string;
  keyword2: string;
  startAt: string;
  endAt: string;
  userId?: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultQnAListApiForm: QnAListApiForm = {
  franchiseId: -1,
  limit: 10,
  pageNo: 1,
  keyword: '',
  keyword2: '',
  startAt: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
  endAt: dayjs().format('YYYY-MM-DD'),
  sortBy: null,
  sortDir: null,
};

export const defaultPostBoardQnAApiForm: PostBoardQnAApiForm = {
  franchiseId: null,
  title: '',
  content: '',
  fileList: [],
};

export interface CommonFile {
  fileKey: string;
  fileUrl: string;
  fileOrgName: string;
}

export interface Comment {
  inquiryCommentId: number;
  authorId: number;
  authorName: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  isUpdated: boolean;
}

export interface GetQAIdForm {
  boardData: QnAData;
  commonFilesList: CommonFile[];
  commentList: Comment[];
}

export interface PostBoardQnAApiForm {
  franchiseId: number | null;
  title: string;
  content: string;
  fileList?: File[];
}

export interface PostCommentApiForm {
  franchiseId: number | null;
  inquiryId: number | null;
  content: string;
  commentList: Comment[];
}
export const defaultPostCommentApiForm: PostCommentApiForm = {
  franchiseId: null,
  inquiryId: null,
  content: '',
  commentList: [],
};

export interface PutQnAApiForm {
  franchiseId: number;
  inquiryId: number;
  title: string;
  content: string;
  deleteFileKeyList: string[];
  fileList: File[];
}
export const defaultPutQnAApiForm: PutQnAApiForm = {
  franchiseId: 0,
  inquiryId: 0,
  title: '',
  content: '',
  deleteFileKeyList: [],
  fileList: [],
};
