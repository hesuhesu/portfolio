/**
 * 사이드바(menuList)와 동일한 규칙으로 pathname 허용 여부를 판별한다.
 * URL 직접 진입 시 PrivateLayout에서 리다이렉트에 사용한다.
 *
 * 보안: 실제 권한은 백엔드 API가 검증해야 한다. 이 모듈은 UX·일관성용이다.
 */
export { pathMatchesPrefix } from './pathPrefix';
export {
  isOrderOnlyFranchiseAccount,
  isNoticeBlockedAccount,
} from './franchiseAccount';
export { isNewStatisticsBlockedByUserId } from './envPolicy';
export { isDesktopPathAllowedForRole } from './desktopAccess';
export {
  getDefaultHomePathForRole,
  getMobileDefaultHomePathForRole,
} from './homePaths';
export { isMobilePrivatePathAllowed } from './mobileAccess';
