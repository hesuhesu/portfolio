import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  PostOwnerCommunityNoticeApiForm,
  PutOwnerCommunityNoticeOidApiForm,
} from '../interface/owner-community';

const url = '/api/owner/community';

// [Owner] 공지사항 단일 삭제
export async function deleteOwnerCommunityNoticeOidApi(
  oid: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/notice/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// [Owner] 공지사항 다중 삭제
export async function deleteOwnerCommunityNoticeApi(
  oids: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/notice`, {
      params: {
        oids,
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// [Owner] QNA 다중 삭제
export async function deleteOwnerCommunityQnaApi(
  oids: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/qna`, {
      params: {
        oids,
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// [Owner] QNA 단일 삭제
export async function deleteOwnerCommunityQnaOidApi(
  oid: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/qna/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// [Owner] QNA 공개/비공개 토글
export async function patchOwnerCommunityQnaOidFlagApi({
  oid,
  flag,
}: {
  oid: number;
  flag: number;
}): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/qna/${oid}/flag`, {
      oid: oid,
      flag: flag,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// [Owner] 공지사항 공개/비공개 토글
export async function patchOwnerCommunityNoticeOidFlagApi({
  oid,
  flag,
}: {
  oid: number;
  flag: number;
}): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/notice/${oid}/flag`, {
      oid: oid,
      flag: flag,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// [Owner] 공지사항 생성
export async function postOwnerCommunityNoticeApi(
  data: PostOwnerCommunityNoticeApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    formData.append('title', data.title ?? '');
    formData.append('content', data.content ?? '');
    formData.append('video', data.video ?? '');
    formData.append('flag', data.flag ?? '1');
    formData.append('popupYn', data.popupYn ?? 'N');
    if (data.popupStartAt) formData.append('popupStartAt', data.popupStartAt);
    if (data.popupEndAt) formData.append('popupEndAt', data.popupEndAt);
    formData.append('popupPriority', String(data.popupPriority ?? 1));
    data?.files?.forEach((file) => formData.append('files', file));
    return await baseApi.post(`${url}/notice`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// [Owner] 공지사항 수정
export async function putOwnerCommunityNoticeOidApi(
  data: PutOwnerCommunityNoticeOidApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    formData.append('oid', data.oid ? data.oid.toString() : '');
    formData.append('title', data.title);
    formData.append('content', data.content);
    formData.append('flag', data.flag);
    formData.append('popupYn', data.popupYn ?? 'N');
    if (data.popupStartAt) formData.append('popupStartAt', data.popupStartAt);
    if (data.popupEndAt) formData.append('popupEndAt', data.popupEndAt);
    formData.append('popupPriority', String(data.popupPriority ?? 1));

    // 신규 파일 업로드
    data?.files.forEach((file) => {
      formData.append('files', file);
    });
    data?.deleteFileIndexes.forEach((idx) =>
      formData.append('deleteFileIndexes', String(idx + 1)),
    );
    return await baseApi.put(`${url}/notice/${data.oid}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  } catch (err: any) {
    return err?.response;
  }
}
