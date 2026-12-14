// [Owner] 공지사항 생성
export interface PostOwnerCommunityNoticeApiForm {
  title: string;
  content: string;
  video: string;
  flag: string;
  popupYn: string;
  popupStartAt: string;
  popupEndAt: string;
  popupPriority: number;
  files: File[];
}
export const defaultPostOwnerCommunityNoticeApiForm: PostOwnerCommunityNoticeApiForm =
  {
    title: '',
    content: '',
    video: '',
    flag: '1',
    popupYn: 'N',
    popupStartAt: '',
    popupEndAt: '',
    popupPriority: 1,
    files: [],
  };

// [Owner] 공지사항 수정
export interface PutOwnerCommunityNoticeOidApiForm {
  oid: number | null;
  title: string;
  content: string;
  video: string;
  flag: string;
  popupYn: string;
  popupStartAt: string;
  popupEndAt: string;
  popupPriority: number;
  files: File[];
  deleteFileIndexes: number[];
}
export const defaultPutOwnerCommunityNoticeOidApiForm: PutOwnerCommunityNoticeOidApiForm =
  {
    oid: null,
    title: '',
    content: '',
    video: '',
    flag: '',
    popupYn: 'N',
    popupStartAt: '',
    popupEndAt: '',
    popupPriority: 1,
    files: [],
    deleteFileIndexes: [],
  };
