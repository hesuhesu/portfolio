const isMobileExperiencePath = (pathname: string) =>
  pathname.includes('/m/experience-');

/**
 * 체험 자재등록 탭1 라우트 — 모바일(/m/experience-…)과 데스크탑 경로
 */
export function getExperienceMaterialRegisterTab1Path(
  pathname: string,
): string {
  if (isMobileExperiencePath(pathname)) {
    return 'm/experience-material-register/tab-1';
  }
  return 'experience-material-register/tab-1';
}

export function getExperienceMaterialRequestPath(pathname: string): string {
  return isMobileExperiencePath(pathname)
    ? 'm/experience-material-request'
    : 'experience-material-request';
}

export function getExperiencePurchaseRequestPath(pathname: string): string {
  return isMobileExperiencePath(pathname)
    ? 'm/experience-purchase-request'
    : 'experience-purchase-request';
}
