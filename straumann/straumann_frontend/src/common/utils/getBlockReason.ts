import {
  canAccessAdminMenu,
  canAccessContractManage,
  isManager,
  isSalesStaff,
  toRole,
} from './role';

enum BlockReason {
  CONTRACT_SEARCH_NO_PERMISSION = '계약 조회 접근 권한 없음', // 고객 가능 (영업은 모바일만)
  CONTRACT_MANAGEMENT_NO_PERMISSION = '계약 관리 접근 권한 없음', // 통합관리자·영업팀원·영업팀장·영업관리 가능

  BOARD_REGISTER_NO_PERMISSION = '게시판 등록 접근 권한 없음', // 통합관리자 가능
  BOARD_MODIFY_NO_PERMISSION = '게시판 수정 접근 권한 없음', // 통합관리자 가능

  USER_ACCOUNT_NO_PERMISSION = '사용자 계정 관리 접근 권한 없음', // 통합관리자 가능
  USER_CONNECTION_NO_PERMISSION = '사용자 접속/이용 통계 접근 권한 없음', // 통합관리자 가능

  BANNER_NO_PERMISSION = '배너 관리 접근 권한 없음', // 통합관리자 가능
}

const getBlockReason = (
  role: number | string | null,
  pathname: string,
): BlockReason | null => {
  const isMobile = window.innerWidth <= 768;
  const roleNum = toRole(role);
  if (!roleNum) return null;

  // 계약 조회: 통합관리자 불가 / 영업 스태프는 PC 불가(모바일만)
  if (isManager(roleNum) && pathname.includes('contract/search')) {
    return BlockReason.CONTRACT_SEARCH_NO_PERMISSION;
  }
  if (
    isSalesStaff(roleNum) &&
    !isMobile &&
    pathname.includes('contract/search')
  ) {
    return BlockReason.CONTRACT_SEARCH_NO_PERMISSION;
  }
  // 계약 관리: 통합관리자·영업팀원·영업팀장·영업관리 접근 가능 (고객 불가)
  if (
    !canAccessContractManage(roleNum) &&
    pathname.includes('contract/manage')
  ) {
    return BlockReason.CONTRACT_MANAGEMENT_NO_PERMISSION;
  }

  // 게시판 등록
  if (!canAccessAdminMenu(roleNum) && pathname.includes('board/register')) {
    return BlockReason.BOARD_REGISTER_NO_PERMISSION;
  }
  // 게시판 수정
  if (!canAccessAdminMenu(roleNum) && pathname.includes('board/modify')) {
    return BlockReason.BOARD_MODIFY_NO_PERMISSION;
  }

  // 사용자 계정 관리
  if (!canAccessAdminMenu(roleNum) && pathname.includes('user/account')) {
    return BlockReason.USER_ACCOUNT_NO_PERMISSION;
  }
  // 사용자 접속/이용 통계
  if (!canAccessAdminMenu(roleNum) && pathname.includes('user/connection')) {
    return BlockReason.USER_CONNECTION_NO_PERMISSION;
  }

  // 배너 관리
  if (!canAccessAdminMenu(roleNum) && pathname.includes('banner')) {
    return BlockReason.BANNER_NO_PERMISSION;
  }

  return null;
};

export { BlockReason, getBlockReason };
