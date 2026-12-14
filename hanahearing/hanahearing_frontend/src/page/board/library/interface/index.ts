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
}

export interface CommonFile {
  fileKey: string;
  fileUrl: string;
  fileOrgName: string;
}

export interface GetBoardResourceResourcesIdForm {
  boardData: BoardData;
  commonFilesList: CommonFile[];
}

// Post

export interface PostBoardResourceListApiForm {
  limit: string;
  pageNo: number;
  keyword: string;
  keyword2: string;
  startAt: string;
  endAt: string;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultPostBoardResourceListApiForm: PostBoardResourceListApiForm =
  {
    limit: '10',
    pageNo: 1,
    keyword: '',
    keyword2: '',
    startAt: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    endAt: dayjs().format('YYYY-MM-DD'),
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
export interface PostBoardResourceListForm {
  boardDataList: BoardData[];
  totalCount: number;
  pageNo?: number;
  limit?: number;
  totalPages?: number;
}

export interface PostBoardResourceApiForm {
  title: string;
  content: string;
  fileList: File[];
}
export const defaultPostBoardResourceApiForm: PostBoardResourceApiForm = {
  title: '',
  content: '',
  fileList: [],
};

// Put

export interface PutBoardResourceResourcesIdApiForm {
  noticesId: number;
  title: string;
  content: string;
  deleteFileKeyList: string[];
  fileList: string[];
}
export const defaultPutBoardResourceResourcesIdApiForm: PutBoardResourceResourcesIdApiForm =
  {
    noticesId: 0,
    title: '',
    content: '',
    deleteFileKeyList: [],
    fileList: [],
  };
