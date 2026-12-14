import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetCommunityNoticeListApiForm,
  GetCommunityQnaListApiForm,
  PostCommunityComIdReplyApiForm,
  PostCommunityQnaApiForm,
  PutCommunityQnaOidApiForm,
  PutCommunityReplyOidApiForm,
} from '../interface/community';

const url = '/api/community';

// 댓글 삭제
export async function deleteCommunityReplyOidApi(
  oid: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/reply/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// QnA 삭제
export async function deleteCommunityQnaOidApi(
  oid: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/qna/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// QnA 상세 조회
export async function getCommunityQnaOidApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/qna/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 최근 QnA 5개 조회
export async function getCommunityQnaApi({
  type,
  page,
}: {
  type: string;
  page?: number;
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/qna`, {
      params: { size: page, type: type },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// QnA 목록 조회
export async function getCommunityQnaListApi(
  data: GetCommunityQnaListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/qna/list`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 공지사항 상세 조회
export async function getCommunityNoticeOidApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/notice/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 공지사항 목록 조회
export async function getCommunityNoticeListApi(
  data: GetCommunityNoticeListApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/notice/list`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 메인 팝업 공지 목록
export async function getCommunityNoticePopupApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/notice/popup`);
  } catch (err: any) {
    return err?.response;
  }
}

// 댓글 생성
export async function postCommunityComIdReplyApi(
  data: PostCommunityComIdReplyApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();

    formData.append('comId', data?.comId!.toString());
    formData.append('reply', data?.reply!);
    formData.append('secretYn', data?.secretYn!.toString());

    if (data?.parentReplyOid !== null && data?.parentReplyOid !== undefined) {
      formData.append('parentReplyOid', data?.parentReplyOid!.toString());
    }

    // 다중 파일 업로드 (같은 키 'files'로 여러 파일 추가)
    if (data?.files && data.files.length > 0) {
      data.files.forEach((file) => {
        formData.append('files', file); // File 객체
      });
    }
    return await baseApi.post(`${url}/${data?.comId}/reply`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// QnA 생성 (다중 파일은 동일 키 'files'로 반복 append — 평면 객체 전송 시 일부만 도착할 수 있음)
export async function postCommunityQnaApi(
  data: PostCommunityQnaApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    formData.append('title', data.title ?? '');
    formData.append('content', data.content ?? '');
    if (data.video != null && data.video !== '') {
      formData.append('video', data.video);
    }
    formData.append('flag', data.flag ?? '1');
    formData.append('method', data.method ?? 'ETC');
    if (data.files?.length) {
      data.files.forEach((file) => formData.append('files', file, file.name));
    }
    return await baseApi.post(`${url}/qna`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 댓글 수정
export async function putCommunityReplyOidApi(
  data: PutCommunityReplyOidApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();

    formData.append('oid', data?.oid!.toString());
    formData.append('reply', data?.reply!);
    if (data?.secretYn !== undefined) {
      formData.append('secretYn', data.secretYn.toString());
    }

    // 추가할 새로운 파일들 (같은 키 'files'로 여러 파일 추가)
    if (data?.files && data.files.length > 0) {
      data.files.forEach((file) => {
        formData.append('files', file);
      });
    }

    // 삭제할 파일 OID들 (같은 키 'deleteFileOids'로 여러 OID 추가)
    if (data?.deleteFileOids && data.deleteFileOids.length > 0) {
      data.deleteFileOids.forEach((oid) => {
        formData.append('deleteFileOids', oid.toString());
      });
    }

    return await baseApi.put(`${url}/reply/${data?.oid}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// QnA 수정 — 서버 deleteFileIndexes 는 1-based, 화면 serverIndex 는 0-based 이므로 여기서 +1
export async function putCommunityQnaOidApi(
  data: PutCommunityQnaOidApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    formData.append('title', data.title ?? '');
    formData.append('content', data.content ?? '');
    if (data.video != null && data.video !== '') {
      formData.append('video', data.video);
    }
    formData.append('flag', data.flag ?? '');
    if (data.method != null && data.method !== '') {
      formData.append('method', data.method);
    }
    if (data.files?.length) {
      data.files.forEach((file) => formData.append('files', file, file.name));
    }
    if (data.deleteFileOids?.length) {
      data.deleteFileOids
        .filter(
          (oid) =>
            oid != null && String(oid) !== 'undefined' && !Number.isNaN(Number(oid)),
        )
        .forEach((oid) => formData.append('deleteFileOids', String(oid)));
    }
    if (data.deleteFileIndexes?.length) {
      data.deleteFileIndexes.forEach((idx) =>
        formData.append('deleteFileIndexes', String(idx + 1)),
      );
    }
    return await baseApi.put(`${url}/qna/${data?.oid}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  } catch (err: any) {
    return err?.response;
  }
}
