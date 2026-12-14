import { isOrderOnlyFranchiseAccount } from './franchiseAccount';

/**
 * PrivateLayout 로고 링크 등 기본 진입 경로.
 * 주문 전용 가맹은 대시보드 대신 주문 경로로 보내 가드와 허용 목록을 맞춘다.
 */
export function getDefaultHomePathForRole(
  role: string,
  franchiseIds?: string,
): string {
  if (isOrderOnlyFranchiseAccount(franchiseIds)) {
    if (role === '1' || role === '4') return 'order/search';
    return 'order/register';
  }
  if (role === '1' || role === '4') return 'order/search';
  return 'dashboard';
}

/** 모바일 햄버거 메뉴 기준 기본 진입 */
export function getMobileDefaultHomePathForRole(
  role: string,
  franchiseIds?: string,
): string {
  if (isOrderOnlyFranchiseAccount(franchiseIds)) {
    return 'mobile/order/search';
  }
  if (role === '1') return 'mobile/order/search';
  return 'mobile/dashboard';
}
