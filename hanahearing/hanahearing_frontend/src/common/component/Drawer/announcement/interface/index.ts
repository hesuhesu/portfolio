export interface PostDrawerNoticeListApiForm {
  limit: number;
  pageNo: number;
  keyword: string;
  keyword2: string;
  startAt: null;
  endAt: null;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultPostDrawerNoticeListApiForm: PostDrawerNoticeListApiForm = {
  limit: 10,
  pageNo: 1,
  keyword: '',
  keyword2: '',
  startAt: null,
  endAt: null,
  sortBy: null,
  sortDir: null,
};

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
}
export interface PostDrawerNoticeListForm {
  boardDataList: BoardData[];
  totalCount: number;
}
