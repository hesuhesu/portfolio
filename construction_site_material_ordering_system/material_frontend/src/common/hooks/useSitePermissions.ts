import { useAtomValue } from 'jotai';
import { jwtInfo, siteInfo } from '../state';
import type { SitePermissionsForm } from '../../interface/mypage';
import { findSiteEntries, pickSiteEntry } from '../utils/siteJwtEntry';

const ALL_ALLOWED: SitePermissionsForm = {
  viewPrice: true,
};

/** Lv4 default — 단가·금액 허용 */
export const LV4_DEFAULT_PERMISSIONS: SitePermissionsForm = { ...ALL_ALLOWED };

/** Lv5 default — 단가·금액 제한 */
export const LV5_DEFAULT_PERMISSIONS: SitePermissionsForm = {
  viewPrice: false,
};

/** role에 따른 DB 저장 default (멤버 수정 모달 role 변경 시) */
export const storedDefaultsForRole = (role: string): SitePermissionsForm => {
  if (role === '5') return { ...LV5_DEFAULT_PERMISSIONS };
  return { ...LV4_DEFAULT_PERMISSIONS };
};

/**
 * 현재 선택 현장의 effective permissions (mypage sites.list.permissions)
 * Lv1~2는 admin/CEO로 항상 전부 허용
 */
export const useSitePermissions = (): SitePermissionsForm => {
  const jwt = useAtomValue(jwtInfo);
  const selectSite = useAtomValue(siteInfo);

  if (jwt?.isAdmin || jwt?.isCEO) {
    return ALL_ALLOWED;
  }

  const siteRow = pickSiteEntry(
    findSiteEntries(jwt?.sites?.list, selectSite?.siteId),
  );

  if (siteRow?.permissions != null) {
    return { ...siteRow.permissions };
  }

  // JWT에 permissions 누락 시 role 기본값 (Lv5 → 단가·금액 비공개)
  if (siteRow?.role === '5') {
    return { ...LV5_DEFAULT_PERMISSIONS };
  }

  return ALL_ALLOWED;
};
