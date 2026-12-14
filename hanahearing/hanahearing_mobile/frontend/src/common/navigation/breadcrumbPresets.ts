import { toAppPath } from '@/common/utils/routePath';
import type { BreadcrumbItem } from './PageBreadcrumb';

export const HOME_CRUMB: BreadcrumbItem = {
  label: '홈',
  to: toAppPath('home'),
};

export const LISTENING_RECORD_HUB_CRUMB: BreadcrumbItem = {
  label: '청취 기록',
  to: toAppPath('home/listening-record'),
};

export const POINT_HUB_CRUMB: BreadcrumbItem = {
  label: '포인트',
  to: toAppPath('home/point'),
};

/** 홈 > 청취 기록 > {current} */
export function listeningRecordBreadcrumb(
  current: string,
  hubTo = LISTENING_RECORD_HUB_CRUMB.to,
): BreadcrumbItem[] {
  return [
    HOME_CRUMB,
    { label: '청취 기록', to: hubTo },
    { label: current },
  ];
}

/** 홈 > 적립금 */
export function pointBreadcrumb(): BreadcrumbItem[] {
  return [HOME_CRUMB, { label: '포인트' }];
}

/** 홈 > 청취 기록 */
export function listeningRecordHubBreadcrumb(): BreadcrumbItem[] {
  return [HOME_CRUMB, { label: '청취 기록' }];
}
