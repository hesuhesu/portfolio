import { matchPath } from 'react-router-dom';

enum BlockReason {
  ACCOUNT_NO_PERMISSION = '계정 관리 접근 권한 없음',
  DASHBOARD_NO_PERMISSION = '대시보드 접근 권한 없음',
  COMPANY_DETAIL_NO_PERMISSION = '회사 상세 정보 접근 권한 없음',
  COMPANY_LIST_NO_PERMISSION = '회사 목록 접근 권한 없음',
  CONTACT_NO_PERMISSION = '문의 관리 접근 권한 없음',
  MATERIAL_NO_PERMISSION = '자재 DATA / 자재관리 / 구매관리 접근 권한 없음',
  WORKSITE_NO_PERMISSION = '현장 관리 접근 권한 없음',
  WORKSITE_LIST_NO_PERMISSION = '현장 목록 접근 권한 없음',
  SEARCH_MANAGEMENT_NO_PERMISSION = '검색 관리 접근 권한 없음',
}

const getBlockReason = (
  role: number | string | null,
  pathname: string,
): BlockReason | null => {
  // 현장 목록 일치 여부
  const isWorksitePath = matchPath(
    { path: `${import.meta.env.VITE_URL_PATH}/worksite-management` },
    pathname,
  );
  const isMobileWorksitePath = matchPath(
    { path: `${import.meta.env.VITE_URL_PATH}/m/worksite-management` },
    pathname,
  );

  // 회사 목록 일치 여부
  const isCompanyPath = matchPath(
    { path: `${import.meta.env.VITE_URL_PATH}/company-management` },
    pathname,
  );
  const isMobileCompanyPath = matchPath(
    { path: `${import.meta.env.VITE_URL_PATH}/m/company-management` },
    pathname,
  );

  if (role === null) return null;

  // 계정 관리: 시스템 관리자만 가능
  if (role !== 1 && pathname.includes('account-management')) {
    return BlockReason.ACCOUNT_NO_PERMISSION;
  }

  // 회사 카테고리: 회사 대표, 시스템 관리자 허용 -> 회사 대표는 이후 목록은 x
  if (role !== 1 && role !== 2 && pathname.includes('company-management')) {
    return BlockReason.COMPANY_LIST_NO_PERMISSION;
  }
  // 시스템 관리자 제외 회사 목록 접근 불가
  if (role !== 1 && isCompanyPath) {
    return BlockReason.COMPANY_LIST_NO_PERMISSION;
  }
  if (role !== 1 && isMobileCompanyPath) {
    return BlockReason.COMPANY_LIST_NO_PERMISSION;
  }

  // 문의하기: 통합 관리자만 가능
  if (role !== 1 && pathname.includes('contact')) {
    return BlockReason.CONTACT_NO_PERMISSION;
  }

  // 자재/구매: 시스템 관리자, 회사 대표 접근 불가
  if (
    role === 1 &&
    (pathname.includes('material-request') ||
      pathname.includes('material-register') ||
      pathname.includes('purchase-request'))
  ) {
    return BlockReason.MATERIAL_NO_PERMISSION;
  }
  // 자재 등록 : 팀 관리자, 팀원 접근 불가
  if ((role === 4 || role === 5) && pathname.includes('material-register')) {
    return BlockReason.MATERIAL_NO_PERMISSION;
  }

  // 통합관리자
  if ((role === 1 || role === 5) && pathname.includes('worksite-management')) {
    return BlockReason.WORKSITE_NO_PERMISSION;
  }
  // 회사 대표 제외 현장 목록 접근 불가 (모바일 추가)
  if (role !== 2 && isWorksitePath) {
    return BlockReason.WORKSITE_LIST_NO_PERMISSION;
  }
  if (role !== 2 && isMobileWorksitePath) {
    return BlockReason.WORKSITE_LIST_NO_PERMISSION;
  }

  // if (
  //   role !== 1 &&
  //   (pathname.includes('search-management') ||
  //     pathname.includes('material-register/tab-2'))
  // ) {
  //   // 통합관리자 검색 관리 접근 불가
  //   return BlockReason.SEARCH_MANAGEMENT_NO_PERMISSION;
  // }

  // if (pathname.includes('dashboard')) {
  //   // 통합관리자 검색 관리 접근 불가
  //   return BlockReason.DASHBOARD_NO_PERMISSION;
  // }

  return null;
};

export { BlockReason, getBlockReason };
