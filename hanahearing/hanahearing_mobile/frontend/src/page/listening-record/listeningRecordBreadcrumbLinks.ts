import { toAppPath } from '@/common/utils/routePath';

/** 로그인 후 청취 기록 flow breadcrumb 링크 */
export const LOGGED_IN_BREADCRUMB_LINKS = {
  to1: toAppPath('home'),
  to2: toAppPath('home/listening-record'),
} as const;

/** 온보딩(로그인 전) 청취 기록 flow breadcrumb 링크 */
export const ONBOARDING_BREADCRUMB_LINKS = {
  to1: toAppPath('login'),
  to2: toAppPath('login/listening-record'),
} as const;
