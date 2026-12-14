import { useAtomValue } from 'jotai';
import { jwtInfo, siteInfo } from '../state';
import { findSiteEntries, pickSiteEntry } from '../utils/siteJwtEntry';

export const useRole = () => {
  const jwt = useAtomValue(jwtInfo);
  const selectSite = useAtomValue(siteInfo);

  const roleReturn = () => {
    // 통합 관리자 (level 1)
    if (jwt?.isAdmin === true) {
      return 1;
    }
    // 회사 대표 (level 2)
    if (jwt?.isCEO === true) {
      return 2;
    }

    const siteRole = pickSiteEntry(
      findSiteEntries(jwt?.sites?.list, selectSite?.siteId),
    );
    if (siteRole) {
      return Number(siteRole.role);
    }
    // 알 수 없음
    return null;
  };

  const findTeamId = (siteId: number) => {
    const team = pickSiteEntry(
      findSiteEntries(jwt?.sites?.list, siteId),
    )?.teamId;
    if (team) {
      return Number(team);
    }
    return null;
  };

  const findTeamName = (siteId: number) => {
    const team = pickSiteEntry(
      findSiteEntries(jwt?.sites?.list, siteId),
    )?.teamName;
    if (team) {
      return team;
    }
    return '';
  };

  return {
    role: roleReturn(),
    findTeamId,
    findTeamName,
    companyId: jwt?.companyInfo?.companyId,
  };
};
