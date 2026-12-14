import { GetNoticesCommentRes } from '../component/notice/types';

/**
 * 공지 댓글 목록 API의 `commentAuthorData.role`(작성자|관리자)을 화면 라벨로 사용.
 * 낙관적 캐시 등으로 숫자 role('1')만 있을 때는 표시용으로 변환한다.
 */
export function noticeCommentAuthorLabel(row: GetNoticesCommentRes): string {
  const raw = row.commentAuthorData?.role?.trim() ?? '';
  if (raw === '작성자' || raw === '관리자') return raw;
  if (raw === '1') return '관리자';
  if (raw !== '') return '작성자';
  return '작성자';
}

/** 댓글 등록 직후 캐시에 넣을 `commentAuthorData.role` (API와 동일한 한글) */
export function noticeCommentAuthorRoleFromJwt(jwtRole: string | undefined) {
  return jwtRole === '1' ? '관리자' : '작성자';
}
