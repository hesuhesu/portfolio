/** 메뉴 그룹 구성 */
export interface MenuGroup {
  match: (pathname: string) => boolean;
  items: { label: string; href: string }[];
}

export const menuGroups: MenuGroup[] = [
  {
    match: (path) => path.startsWith('/dashboard'),
    items: [{ label: '대시 보드', href: 'dashboard' }],
  },
  {
    match: (path) => path.startsWith('/student'),
    items: [{ label: '수련생 관리', href: 'student/search' }],
  },
  {
    match: (path) => path.startsWith('/advancement_management'),
    items: [
      {
        label: '승급 체계 관리',
        href: 'advancement_management/advancement/system/management',
      },
      {
        label: '심사 기준 관리',
        href: 'advancement_management/audit/standard/management',
      },
      {
        label: '승급 일정 관리',
        href: 'advancement_management/advancement/schedule/management',
      },
      {
        label: '승급 대상 리스트',
        href: 'advancement_management/advancement/target/list',
      },
    ],
  },
  {
    match: (path) => path.startsWith('/register_stamp'),
    items: [
      { label: '도장 정보 관리', href: 'register_stamp/start' },
      { label: '수련비 관리', href: 'register_stamp/start' },
      { label: '공지 및 알림', href: 'register_stamp/start' },
      { label: '수련생 문의', href: 'register_stamp/start' },
    ],
  },
  {
    match: (path) => path.startsWith('/service'),
    items: [
      { label: '서비스 신청', href: 'service/apply' },
      { label: '서비스 이용 문의', href: 'service/apply' },
    ],
  },
];
