import { GetMemberApiForm, GetMemberFormList } from '../../interface/member';
import { getMemberViewPriceAccessLabel } from './formatMemberViewPriceAccess';
import { memberAffiliationToRoleFilter } from './memberManagementFilter';

/** 클라이언트 필터 — 소속(Lv)·단가 권한 */
export const filterMemberList = (
  list: GetMemberFormList[] | undefined,
  searchParams: Pick<
    GetMemberApiForm,
    'teamId' | 'roleFilter' | 'viewPriceFilter'
  >,
): GetMemberFormList[] => {
  if (!list?.length) return [];

  const roleFilter =
    searchParams.roleFilter ||
    memberAffiliationToRoleFilter(searchParams.teamId);

  return list.filter((item) => {
    if (roleFilter && item.role !== roleFilter) {
      return false;
    }

    if (searchParams.viewPriceFilter) {
      const isOpen = getMemberViewPriceAccessLabel(item) === '공개';
      if (searchParams.viewPriceFilter === 'open' && !isOpen) return false;
      if (searchParams.viewPriceFilter === 'closed' && isOpen) return false;
    }

    return true;
  });
};
