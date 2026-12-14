import { GetMyPageFormSitesList } from '../../interface/mypage';

/** siteId 숫자/문자 혼용·동일 현장 중복(site+team) 대비 */
export const findSiteEntries = (
  list: GetMyPageFormSitesList[] | undefined,
  siteId: number | string | null | undefined,
) => {
  if (siteId == null || siteId === '') return [];
  const target = Number(siteId);
  if (Number.isNaN(target)) return [];
  return (list ?? []).filter((site) => Number(site.siteId) === target);
};

/** 팀 소속 행 우선 — permissions·teamName이 team 행에 있음 */
export const pickSiteEntry = (entries: GetMyPageFormSitesList[]) => {
  if (entries.length === 0) return undefined;
  return (
    entries.find((site) => site.teamId != null || !!site.teamName) ?? entries[0]
  );
};
