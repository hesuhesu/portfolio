/**
 * 게시글 등록 - 요청
 * POST /api/board
 */
export interface PostBoardApiForm {
  title: string;
  content: string;
  files: File[];
}

export const defaultPostBoardApiForm: PostBoardApiForm = {
  title: '',
  content: '',
  files: [],
};

/**
 * 게시글 등록 - 응답
 * POST /api/board
 */
export interface PostBoardForm {
  id: number | null;
  title: string;
  file: PostBoardFormFile[];
  createdAt: string;
  content: string;
  viewCount: number | null;
}

export interface PostBoardFormFile {
  boardId: number | null;
  url: string;
  originalName: string;
}

/**
 * 게시글 상세 조회 - 요청
 * GET /api/board/{id}
 */
export interface GetBoardIdApiForm {
  id: number | null;
}

export const defaultGetBoardIdApiForm: GetBoardIdApiForm = {
  id: null,
};

/**
 * 게시글 상세 조회 - 응답
 * GET /api/board/{id}
 */
export interface GetBoardIdForm {
  id: number | null;
  title: string;
  file: GetBoardIdFormFile[];
  createdAt: string;
  content: string;
  viewCount: number | null;
}

export interface GetBoardIdFormFile {
  boardId: number | null;
  url: string;
  originalName: string;
}

/**
 * 게시글 목록 조회 - 요청
 * GET /api/board
 */
export interface GetBoardApiForm {
  size: number;
  page: number;
}

export const defaultGetBoardApiForm: GetBoardApiForm = {
  size: 15,
  page: 1,
};

/**
 * 게시글 목록 조회 - 응답
 * GET /api/board
 */
export interface GetBoardForm {
  list: GetBoardFormList[];
  page: number | null;
  size: number | null;
  totalCount: number | null;
  totalPage: number | null;
}
export interface GetBoardFormList {
  id: number | null;
  title: string;
  isFile: boolean;
  createdAt: string;
  viewCount: number | null;
}

/**
 * 게시글 수정 - 요청
 * PATCH /api/board
 */
export interface PatchBoardApiForm {
  id: number | null;
  title: string;
  content: string;
  files: File[];
}

export const defaultPatchBoardApiForm: PatchBoardApiForm = {
  id: null,
  title: '',
  content: '',
  files: [],
};

/**
 * 게시글 삭제 - 요청
 * DELETE /api/board
 */
export interface DeleteBoardApiForm {
  id: number | null;
}

export const defaultDeleteBoardApiForm: DeleteBoardApiForm = {
  id: null,
};
