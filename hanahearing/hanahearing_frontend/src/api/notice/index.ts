import {
  CreateNoticesCommentReqBody,
  DeleteNoticesCommentReqBody,
  GetNoticesCommentRes,
  NoticesCommentData,
  UpdateNoticesCommentReqBody,
} from '../../common/component/notice/types';
import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/board/notice';

// Get
/**
 * 읽지 않은 공지사항 조회
 * GET /api/board/notice/unread
 */
export async function getUnreadNoticesApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/unread`);
  } catch (err: any) {
    return err?.response;
  }
}

// Post
/**
 * 공지사항 읽음 처리
 * POST /api/board/notice/{noticesId}/read
 */
export async function postNoticeReadApi(
  noticesId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${noticesId}/read`, {});
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 공지사항 댓글 목록
 * GET /api/board/notice/comment?noticesId=&franchiseId=
 */
export async function getNoticeCommentsApi(
  noticesId: number,
  franchiseId: number,
): Promise<DefaultResType<GetNoticesCommentRes[]>> {
  try {
    return await baseApi.get(`${url}/comment`, {
      params: { noticesId, franchiseId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 공지사항 댓글 작성
 * POST /api/board/notice/comment
 */
export async function postNoticeCommentApi(
  body: CreateNoticesCommentReqBody,
): Promise<DefaultResType<NoticesCommentData>> {
  try {
    return await baseApi.post(`${url}/comment`, body);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 공지사항 댓글 수정
 * PATCH /api/board/notice/comment
 */
export async function patchNoticeCommentApi(
  body: UpdateNoticesCommentReqBody,
): Promise<DefaultResType<NoticesCommentData>> {
  try {
    return await baseApi.patch(`${url}/comment`, body);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 공지사항 댓글 삭제
 * DELETE /api/board/notice/comment
 */
export async function deleteNoticeCommentApi(
  body: DeleteNoticesCommentReqBody,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/comment`, { data: body });
  } catch (err: any) {
    return err?.response;
  }
}
