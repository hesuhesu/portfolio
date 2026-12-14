export interface GetUserPendingFranchiseApiForm {
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetUserPendingFranchiseApiForm: GetUserPendingFranchiseApiForm =
  {
    limit: 10,
    pageNo: 1,
    franchiseId: null,
    sortBy: null,
    sortDir: null,
  };

export interface User {
  userId: number;
  loginId: string;
  password: string;
  name: string;
  mobilePhone: string;
  email: string;
  registeredAt: string; // ISO 날짜 문자열
  updatedAt: string;
  deleted: boolean;
  role: string;
  status: string;
  centerName: string;
  franchiseIds: number[];
}
export interface GetUserPendingFranchiseForm {
  userList: User[];
  totalCount: number;
}

export interface PutUserStatusApiForm {
  userIdList: number[];
  role: string | null;
  status: string | null;
}
export const defaultPutUserStatusApiForm: PutUserStatusApiForm = {
  userIdList: [],
  role: null,
  status: null,
};
