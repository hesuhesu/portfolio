// 역할/경로 기준으로 매출입 문구를 공통 변환한다.
const STAFF_ROLE = '3';

export const isStaffRole = (role?: string) => role === STAFF_ROLE;

const isRevenuePath = (pathname?: string) => !!pathname?.includes('/revenues');

export const adjustRevenueLabelForStaff = ({
  text,
  role,
  pathname,
}: {
  text?: string;
  role?: string;
  pathname?: string;
}) =>
  isStaffRole(role) && isRevenuePath(pathname)
    ? text?.replaceAll('매출입', '매출')
    : text;

export const getRevenueOverviewTitle = (role?: string) =>
  isStaffRole(role) ? '매출 현황' : '매출입 현황';

export const getFranchiseRevenueOverviewTitle = (role?: string) =>
  isStaffRole(role) ? '가맹점 매출 현황' : '가맹점 매출입 현황';
