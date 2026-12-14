interface MenuItem {
  label: string;
  href: string;
  activePaths?: string[]; // 활성화 판별용 경로 추가
}

interface MenuAdminItem {
  label: string;
  href: string;
  activePaths?: string[]; // 활성화 판별용 경로 추가
  key?: string;
}
export interface MenuGroup {
  match: (pathname: string) => boolean;
  items: MenuItem[];
}

export interface MenuAdminGroup {
  match: (pathname: string) => boolean;
  items: MenuAdminItem[];
}

export const getMenuGroups = (gymId?: string): MenuGroup[] => [
  {
    match: (path) => path.startsWith('/my_info'),
    items: [{ label: 'myInfoLabel', href: 'my_info' }],
  },
  {
    match: (path) => path.startsWith('/dashboard'),
    items: [{ label: 'dashboardLabel', href: 'dashboard' }],
  },
  {
    match: (path) => path.startsWith('/account'),
    items: [{ label: 'accountLabel', href: 'account' }],
  },
  {
    match: (path) => path.startsWith('/student'),
    items: [{ label: 'studentLabel', href: 'student/search' }],
  },
  {
    match: (path) => path.startsWith('/advancement_management'),
    items: [
      {
        label: 'advancementSystemLabel',
        href: 'advancement_management/advancement/system/management',
      },
      {
        label: 'auditStandardLabel',
        href: 'advancement_management/audit/standard/management',
      },
      {
        label: 'advancementscheduleLabel',
        href: 'advancement_management/advancement/schedule/management',
      },
      {
        label: 'advancementTargetListLabel',
        href: 'advancement_management/advancement/target/list',
      },
    ],
  },
  {
    match: (path) => path.startsWith('/advancement_audit'),
    items: [
      {
        label: 'onlineAuditLabel',
        href: 'advancement_audit/online/advancement/audit',
        activePaths: [
          'advancement_audit/online/advancement/audit',
          'advancement_audit/advancement/audit/progress',
          'advancement_audit/audit/result/last',
        ],
      },
      {
        label: 'auditResultManageLabel',
        href: 'advancement_audit/audit/result/management',
      },
    ],
  },
  {
    match: (path) => path.startsWith('/advancement_audit/issue'),
    items: [
      {
        label: 'issueAllLabel',
        href: 'advancement_audit/issue/all',
      },
      {
        label: 'issueOneLabel',
        href: 'advancement_audit/issue/one',
      },
      {
        label: 'issuePromotionCertificate',
        href: 'advancement_audit/issue/promotion/certificate',
      },
    ],
  },
  {
    match: (path) => path.startsWith('/register_stamp'),
    items: [
      {
        label: 'gymInfoManageLabel',
        href: gymId ? `register_stamp/modify/${gymId}` : 'register_stamp/start',
        activePaths: [
          'register_stamp/modify',
          'register_stamp/create',
          'register_stamp/start',
        ],
      },
      {
        label: 'trainingFeeManageLabel',
        href: `register_stamp/training-fee-management`,
      },
      { label: 'notificationLabel', href: 'register_stamp/notice' },
      { label: 'studentInquiryLabel', href: 'register_stamp/student-inquiry' },
    ],
  },
  {
    match: (path) => path.startsWith('/service'),
    items: [
      { label: 'serviceApplyLabel', href: 'service/apply' },
      { label: 'serviceInquiryLabel', href: 'service/inquiry' },
    ],
  },
];

export const getMenuAdminGroups = (gymId?: string): MenuAdminGroup[] => [
  {
    match: (path) => path.startsWith('/my_info/admin'),
    items: [{ label: 'myInfoLabel', href: 'my_info/admin' }],
  },
  {
    match: (path) => path.startsWith('/dashboard'),
    items: [{ label: 'dashboardLabel', href: 'dashboard', key: '1' }],
  },
  {
    match: (path) => path.startsWith('/advancement_management'),
    items: [
      {
        label: 'advancementSystemLabel',
        href: 'advancement_management/advancement/system/management',
        key: '2',
      },
      {
        label: 'auditStandardLabel',
        href: 'advancement_management/audit/standard/management',
        key: '3',
      },
      {
        label: 'advancementscheduleLabel',
        href: 'advancement_management/advancement/schedule/management',
        key: '4',
      },
      {
        label: 'advancementTargetListLabel',
        href: 'advancement_management/advancement/target/list',
        key: '5',
      },
    ],
  },
  {
    match: (path) => path.startsWith('/advancement_audit'),
    items: [
      {
        label: 'onlineAuditLabel',
        href: 'advancement_audit/online/advancement/audit',
        activePaths: [
          'advancement_audit/online/advancement/audit',
          'advancement_audit/advancement/audit/progress',
          'advancement_audit/audit/result/last',
        ],
        key: '6',
      },
      {
        label: 'auditResultManageLabel',
        href: 'advancement_audit/audit/result/management',
        key: '7',
      },
    ],
  },
  {
    match: (path) => path.startsWith('/student'),
    items: [{ label: 'studentLabel', href: 'student/search', key: '8' }],
  },
  {
    match: (path) => path.startsWith('/advancement_audit/issue'),
    items: [
      {
        label: 'issueAllLabel',
        href: 'advancement_audit/issue/all',
      },
      {
        label: 'issueOneLabel',
        href: 'advancement_audit/issue/one',
      },
      {
        label: 'issuePromotionCertificate',
        href: 'advancement_audit/issue/promotion/certificate',
      },
    ],
  },
  {
    match: (path) => path.startsWith('/register_stamp'),
    items: [
      {
        label: 'gymInfoManageLabel',
        href: gymId ? `register_stamp/modify/${gymId}` : 'register_stamp/start',
        activePaths: [
          'register_stamp/modify',
          'register_stamp/create',
          'register_stamp/start',
        ],
        key: '9',
      },
      {
        label: 'trainingFeeManageLabel',
        href: `register_stamp/training-fee-management`,
        key: '10',
      },
      { label: 'notificationLabel', href: 'register_stamp/notice', key: '11' },
      {
        label: 'studentInquiryLabel',
        href: 'register_stamp/student-inquiry',
        key: '12',
      },
    ],
  },
  {
    match: (path) => path.startsWith('/account'),
    items: [{ label: 'accountLabel', href: 'account', key: '13' }],
  },
  {
    match: (path) => path.startsWith('/service'),
    items: [
      { label: 'serviceApplyLabel', href: 'service/apply', key: '14' },
      { label: 'serviceInquiryLabel', href: 'service/inquiry', key: '15' },
    ],
  },
];
