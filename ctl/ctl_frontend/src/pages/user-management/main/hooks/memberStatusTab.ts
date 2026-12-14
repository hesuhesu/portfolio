/**
 * @file 사용자 목록 상태 탭 ↔ GET /api/member status 매핑
 * @description API는 enum 이름(ACTIVE/IDLE/LOCKED) 사용
 */

export type MemberStatusTabId = 'all' | 'active' | 'idle' | 'locked';

export type MemberStatusTab = {
  id: MemberStatusTabId;
  label: string;
  status: '' | 'ACTIVE' | 'IDLE' | 'LOCKED';
};

export const MEMBER_STATUS_TABS: MemberStatusTab[] = [
  { id: 'all', label: '전체', status: '' },
  { id: 'active', label: '활성', status: 'ACTIVE' },
  { id: 'idle', label: '유휴', status: 'IDLE' },
  { id: 'locked', label: '잠김', status: 'LOCKED' },
];

/** URL searchParams.status → 활성 탭 id */
export const resolveMemberStatusTabId = (
  status?: string,
): MemberStatusTabId => {
  const normalized = (status ?? '').toUpperCase();
  return (
    MEMBER_STATUS_TABS.find((tab) => tab.status.toUpperCase() === normalized)
      ?.id ?? 'all'
  );
};
