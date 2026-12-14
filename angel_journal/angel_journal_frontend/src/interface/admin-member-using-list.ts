// 일지 사용 현황 [응답]
export interface GetAdminMemberUsingListForm {
  schoolOid: number;
  schoolName: string;
  memberList: GetAdminMemberUsingListApiFormMemberList[];
  waitingList: GetAdminMemberUsingListApiFormWaitingList[];
}
export interface GetAdminMemberUsingListApiFormMemberList {
  oid: number;
  name: string;
  adminYn: 'Y' | 'N';
  id: string;
  roomTel: string;
}
export interface GetAdminMemberUsingListApiFormWaitingList {
  oid: number;
  id: string;
  name: string;
}

// 관리자 권한 양도하기 [요청]
export interface PostAdminMemberTransferAdminApiForm {
  memberOid: number | null;
  newMemberOid: number | null;
  schoolOid: number | null;
}
export const defaultPostAdminMemberTransferAdminApiForm: PostAdminMemberTransferAdminApiForm =
  {
    memberOid: null,
    newMemberOid: null,
    schoolOid: null,
  };

// 사용자 내보내기 [요청]
export interface PostAdminMemberSendOutApiForm {
  memberOidList: number[];
  schoolOid: number | null;
}
export const defaultPostAdminMemberSendOutApiForm: PostAdminMemberSendOutApiForm =
  {
    memberOidList: [],
    schoolOid: null,
  };

// 사용자 승인/반려 [요청]
export interface PostAdminMemberAllowDenyApiForm {
  memberOidList: number[];
  schoolOid: number | null;
  type: string;
}
export const defaultPostAdminMemeberAllowDenyApiForm: PostAdminMemberAllowDenyApiForm =
  {
    memberOidList: [],
    schoolOid: null,
    type: '',
  };
