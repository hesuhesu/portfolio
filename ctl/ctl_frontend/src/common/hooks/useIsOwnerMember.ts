import { useAtomValue } from 'jotai';
import type { GetMemberMeForm } from '../../interfaces/회원';
import { jwtInfo } from '../state';

/**
 * GET /api/member/me 기준. 슈퍼관리자(OWNER)만 자료실·공지 등록 등 관리 API 사용 가능.
 */
export function useIsOwnerMember(): boolean {
  const me = useAtomValue(jwtInfo);
  if (!me || typeof me !== 'object' || Array.isArray(me)) {
    return false;
  }
  return (me as GetMemberMeForm).type === 'OWNER';
}
