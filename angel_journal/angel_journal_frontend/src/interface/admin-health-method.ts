// 학교별 건강관리 쪽지 삭제 [요청]
export interface DeleteAdminHealthMethodOidApiForm {
  oid: number | null;
  memberOid: number | null;
  schoolOid: number | null;
}
export const defaultDeleteAdminHealthMethodOidApiForm: DeleteAdminHealthMethodOidApiForm =
  {
    oid: null,
    memberOid: null,
    schoolOid: null,
  };

// 건강관리 쪽지 단일 조회 [응답]
export interface GetAdminHealthMethodOidForm {
  oid: number;
  mainSymptom: string;
  title: string;
  content: string;
  memberOid: number;
  memberName: string;
  registDt: string;
  updateDt: string;
  schoolOid: number;
}

// 학교별 건강관리 쪽지 목록 조회 [응답]
export interface GetAdminHealthMethodForm {
  oid: number;
  mainSymptom: string;
  title: string;
  content: string;
  memberOid: number;
  memberName: string;
  registDt: string;
  updateDt: string;
  schoolOid: number;
}

// 학교별 건강관리 쪽지 생성 [요청]
export interface PostAdminHealthMethodApiForm {
  mainSymptom: string;
  title: string;
  content: string;
  memberOid: number | null;
  schoolOid: number | null;
}
export const defaultPostAdminHealthMethodApiForm: PostAdminHealthMethodApiForm =
  {
    mainSymptom: '',
    title: '',
    content: '',
    memberOid: null,
    schoolOid: null,
  };

// 학교별 건강관리 쪽지 수정 [요청]
export interface PutAdminHealthMethodOidApiForm {
  oid: number | null;
  mainSymptom: string;
  title: string;
  content: string;
  memberOid: number | null;
  schoolOid: number | null;
}
export const defaultPutAdminHealthMethodOidApiForm: PutAdminHealthMethodOidApiForm =
  {
    oid: null,
    mainSymptom: '',
    title: '',
    content: '',
    memberOid: null,
    schoolOid: null,
  };
