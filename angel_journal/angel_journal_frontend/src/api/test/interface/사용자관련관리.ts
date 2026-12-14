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

export interface PostAdminMemberSendOutApiForm {
  memberOidList: number | null[];
  schoolOid: number | null;
}

export const defaultPostAdminMemberSendOutApiForm: PostAdminMemberSendOutApiForm =
  {
    memberOidList: [],
    schoolOid: null,
  };

export interface PostAdminMemberAllowDenyApiForm {
  memberOidList: number | null[];
  schoolOid: number | null;
  type: string;
}

export const defaultPostAdminMemberAllowDenyApiForm: PostAdminMemberAllowDenyApiForm =
  {
    memberOidList: [],
    schoolOid: null,
    type: '',
  };

export interface GetMemberUsingListApiForm {
  schoolOid: number | null;
}

export const defaultGetMemberUsingListApiForm: GetMemberUsingListApiForm = {
  schoolOid: null,
};

export interface GetMemberUsingListForm {
  schoolOid?: number | null;
  schoolName?: string;
  memberList?: GetMemberUsingListFormMemberList[];
  waitingList?: GetMemberUsingListFormWaitingList[];
}

export interface GetMemberUsingListFormMemberList {
  oid?: number | null;
  name?: string;
  adminYn?: string;
  id?: string;
  roomTel?: string;
}

export interface GetMemberUsingListFormWaitingList {
  oid?: number | null;
  id?: string;
  name?: string;
}
