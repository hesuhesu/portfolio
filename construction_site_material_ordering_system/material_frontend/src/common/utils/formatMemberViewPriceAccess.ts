import { GetMemberFormList } from '../../interface/member';

/** Lv3 이하는 항상 공개, Lv4/Lv5는 canViewPrice 기준 */
export const getMemberViewPriceAccessLabel = (
  member: GetMemberFormList,
): '공개' | '비공개' => {
  if (Number(member.role) <= 3) return '공개';
  return member.canViewPrice === false ? '비공개' : '공개';
};
