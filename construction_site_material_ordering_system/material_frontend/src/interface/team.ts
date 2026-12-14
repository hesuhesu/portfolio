// 팀 상세 조회 [응답]
export interface GetTeamIdForm {
  teamId: number;
  teamName: string;
  status: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  siteId: number;
  siteName: string;
}

// 팀 목록 조회 [요청]
export interface GetTeamApiForm {
  limit?: number;
  pageNo?: number;
  siteId: number | null;
  gubun: string;
  keyword: string;
}
export const defaultGetTeamApiForm: GetTeamApiForm = {
  limit: 10,
  pageNo: 1,
  siteId: null,
  gubun: '1',
  keyword: '',
};
// 팀 목록 조회 [응답]
export interface GetTeamForm {
  list: GetTeamFormList[];
  totalCount: number;
}
export interface GetTeamFormList {
  teamId: number;
  teamName: string;
  status: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  siteId: number;
  siteName: string;
}

// 팀 등록 [요청]
export interface PostTeamApiForm {
  siteId: number | null;
  teamName: string;
  description: string;
}
export const defaultPostTeamApiForm: PostTeamApiForm = {
  siteId: null,
  teamName: '',
  description: '',
};

// 팀 수정 [요청]
export interface PutTeamIdApiForm {
  id: number | null;
  teamName: string;
  description: string;
}
export const defaultPutTeamIdApiForm: PutTeamIdApiForm = {
  id: null,
  teamName: '',
  description: '',
};
