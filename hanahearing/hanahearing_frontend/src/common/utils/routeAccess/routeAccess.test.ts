const TEST_BASE_PATH = '';

type RouteAccessModule = typeof import('./index');

async function loadRouteAccess(
  noticeBlockedCsv = '20008972',
  orderOnlyFranchiseIdsCsv?: string,
  newStatisticsAllowedUserIdsCsv?: string,
): Promise<RouteAccessModule> {
  process.env.REACT_APP_URL_PATH = TEST_BASE_PATH;
  process.env.REACT_APP_NOTICE_BLOCKED_FRANCHISE_IDS = noticeBlockedCsv;
  // 미지정 시 모듈 내부 fallback(20008958 단일) 검증
  if (orderOnlyFranchiseIdsCsv !== undefined) {
    process.env.REACT_APP_ORDER_ONLY_FRANCHISE_IDS = orderOnlyFranchiseIdsCsv;
  } else {
    delete process.env.REACT_APP_ORDER_ONLY_FRANCHISE_IDS;
  }
  if (newStatisticsAllowedUserIdsCsv !== undefined) {
    process.env.REACT_APP_NEW_STATISTICS_ALLOWED_USER_IDS =
      newStatisticsAllowedUserIdsCsv;
  } else {
    delete process.env.REACT_APP_NEW_STATISTICS_ALLOWED_USER_IDS;
  }
  jest.resetModules();
  return import('./index');
}

function toPath(segment: string): string {
  return TEST_BASE_PATH ? `${TEST_BASE_PATH}/${segment}` : `/${segment}`;
}

const DESKTOP_SEGMENTS = [
  'dashboard',
  'customer',
  'schedule',
  'order',
  'inventory',
  'product',
  'incoming',
  'franchise',
  'repair',
  'bill',
  'account',
  'tax',
  'sms',
  'deposit',
  'statistics',
  'setup',
  'revenues',
  'board',
  'policy',
  'sales',
  'insurance',
  'returns',
  'trial',
  'hq_invoice',
  'hq_processing',
  'service-journey-rollback',
  'incentive',
  'publish',
] as const;

const MOBILE_SEGMENTS = [
  'mobile/dashboard',
  'mobile/bill',
  'mobile/order',
  'mobile/customer',
] as const;

const DESKTOP_ALLOWED_BY_ROLE: Record<string, ReadonlySet<string>> = {
  '1': new Set([
    'order',
    'inventory',
    'product',
    'incoming',
    'franchise',
    'repair',
    'returns',
    'account',
    'tax',
    'statistics',
    'setup',
    'revenues',
    'board',
    'policy',
    'sales',
    'hq_invoice',
    'hq_processing',
    'service-journey-rollback',
    'publish',
  ]),
  '2': new Set([
    'dashboard',
    'customer',
    'schedule',
    'order',
    'inventory',
    'product',
    'incoming',
    'repair',
    'returns',
    'bill',
    'account',
    'sms',
    'deposit',
    'setup',
    'revenues',
    'board',
    'policy',
    'sales',
    'insurance',
    'trial',
    'incentive',
    'publish',
  ]),
  '3': new Set([
    'dashboard',
    'customer',
    'schedule',
    'order',
    'inventory',
    'product',
    'incoming',
    'repair',
    'returns',
    'account',
    'sms',
    'setup',
    'board',
    'policy',
    'sales',
    'insurance',
    'trial',
    'publish',
  ]),
  '4': new Set(['order', 'setup', 'policy', 'publish']),
};

const DESKTOP_ALLOWED_PROBE_BY_ROLE: Record<
  string,
  Partial<Record<(typeof DESKTOP_SEGMENTS)[number], string>>
> = {
  '1': {
    order: 'order/search',
    inventory: 'inventory/management',
    product: 'product/management',
    incoming: 'incoming/search',
    franchise: 'franchise',
    repair: 'repair/management',
    returns: 'returns/management',
    account: 'account/hq',
    tax: 'tax',
    statistics: 'statistics/sales_revenue/tab1',
    setup: 'setup',
    revenues: 'revenues/sales_revenue/tab1',
    board: 'board/announcement/main',
    policy: 'policy/service',
    sales: 'sales/management',
    hq_invoice: 'hq_invoice',
    hq_processing: 'hq_processing',
    publish: 'publish/example',
  },
  '2': {
    dashboard: 'dashboard',
    customer: 'customer/register',
    schedule: 'schedule',
    order: 'order/register',
    inventory: 'inventory/management',
    product: 'product/management',
    incoming: 'incoming/management',
    repair: 'repair/management',
    returns: 'returns/management',
    bill: 'bill/search/invoice',
    account: 'account/franchise',
    sms: 'sms/management',
    deposit: 'deposit/deposit_search',
    setup: 'setup',
    revenues: 'revenues/sales_revenue/tab1',
    board: 'board/announcement/main',
    policy: 'policy/service',
    sales: 'sales/management',
    insurance: 'insurance/accessory/management',
    trial: 'trial',
    incentive: 'incentive',
    publish: 'publish/example',
  },
  '3': {
    dashboard: 'dashboard',
    customer: 'customer/register',
    schedule: 'schedule',
    order: 'order/register',
    inventory: 'inventory/management',
    product: 'product/management',
    incoming: 'incoming/management',
    repair: 'repair/management',
    returns: 'returns/management',
    account: 'account/franchise',
    sms: 'sms/management',
    setup: 'setup',
    board: 'board/announcement/main',
    policy: 'policy/service',
    sales: 'sales/management',
    insurance: 'insurance/accessory/management',
    trial: 'trial',
    publish: 'publish/example',
  },
  '4': {
    order: 'order/search',
    setup: 'setup',
    policy: 'policy/service',
    publish: 'publish/example',
  },
};

const MOBILE_ALLOWED_BY_ROLE: Record<string, ReadonlySet<string>> = {
  '1': new Set(['mobile/order']),
  '2': new Set([
    'mobile/dashboard',
    'mobile/bill',
    'mobile/order',
    'mobile/customer',
  ]),
  '3': new Set([
    'mobile/dashboard',
    'mobile/bill',
    'mobile/order',
    'mobile/customer',
  ]),
  '4': new Set([
    'mobile/dashboard',
    'mobile/bill',
    'mobile/order',
    'mobile/customer',
  ]),
};

describe('routeAccess', () => {
  describe('pathMatchesPrefix', () => {
    test('동일 경로는 true', async () => {
      const { pathMatchesPrefix } = await loadRouteAccess();
      expect(pathMatchesPrefix('/order', '/order')).toBe(true);
    });

    test('prefix 하위 경로는 true', async () => {
      const { pathMatchesPrefix } = await loadRouteAccess();
      expect(pathMatchesPrefix('/order/search', '/order')).toBe(true);
    });

    test('문자열만 닮은 경로는 false', async () => {
      const { pathMatchesPrefix } = await loadRouteAccess();
      expect(pathMatchesPrefix('/order-history', '/order')).toBe(false);
    });

    test('빈 prefix는 false', async () => {
      const { pathMatchesPrefix } = await loadRouteAccess();
      expect(pathMatchesPrefix('/order/search', '')).toBe(false);
    });
  });

  describe('isDesktopPathAllowedForRole', () => {
    const roles = ['1', '2', '3', '4'] as const;
    const desktopCases = DESKTOP_SEGMENTS.flatMap((segment) =>
      roles.map((role) => ({
        segment,
        role,
        expected: DESKTOP_ALLOWED_BY_ROLE[role].has(segment),
        probe:
          DESKTOP_ALLOWED_PROBE_BY_ROLE[role][segment] ??
          `${segment}/__blocked`,
      })),
    );

    test.each(desktopCases)(
      'role=%s segment=%s probe=%s -> %s',
      async ({ role, expected, probe }) => {
        const { isDesktopPathAllowedForRole } = await loadRouteAccess();
        const pathname = toPath(probe);
        expect(isDesktopPathAllowedForRole(pathname, role)).toBe(expected);
      },
    );

    test('role이 없으면 true', async () => {
      const { isDesktopPathAllowedForRole } = await loadRouteAccess();
      expect(isDesktopPathAllowedForRole(toPath('dashboard'), undefined)).toBe(
        true,
      );
    });

    test('알 수 없는 role이면 true', async () => {
      const { isDesktopPathAllowedForRole } = await loadRouteAccess();
      expect(isDesktopPathAllowedForRole(toPath('dashboard'), '999')).toBe(
        true,
      );
    });

    test.each(['1', '2', '3', '4'])(
      '특수 계정이면 role=%s 에서 /order·/customer만 허용',
      async (role) => {
        const { isDesktopPathAllowedForRole } = await loadRouteAccess();
        expect(
          isDesktopPathAllowedForRole('/order/search', role, '20008958'),
        ).toBe(true);
        expect(
          isDesktopPathAllowedForRole('/customer/management', role, '20008958'),
        ).toBe(true);
        expect(
          isDesktopPathAllowedForRole('/dashboard', role, '20008958'),
        ).toBe(false);
        expect(
          isDesktopPathAllowedForRole(
            '/board/announcement/main',
            role,
            '20008958',
          ),
        ).toBe(false);
      },
    );

    test.each([
      ['1', false],
      ['2', true],
      ['3', true],
      ['4', false],
    ] as const)(
      '공지차단 계정이면 공지는 차단·비공지는 메뉴(role) 그대로 role=%s dashboard=%s',
      async (role, dashboardAllowed) => {
        const { isDesktopPathAllowedForRole } = await loadRouteAccess();
        expect(
          isDesktopPathAllowedForRole(
            '/board/announcement/main',
            role,
            '20008972',
          ),
        ).toBe(false);
        expect(
          isDesktopPathAllowedForRole('/dashboard', role, '20008972'),
        ).toBe(dashboardAllowed);
      },
    );

    test.each(['1', '2', '3', '4'])(
      'prod와 같이 공지CSV에 20008958 포함 시 order-only+공지차단 AND role=%s',
      async (role) => {
        const { isDesktopPathAllowedForRole } =
          await loadRouteAccess('20008977,20008958');
        expect(
          isDesktopPathAllowedForRole('/order/search', role, '20008958'),
        ).toBe(true);
        expect(
          isDesktopPathAllowedForRole('/customer/register', role, '20008958'),
        ).toBe(true);
        expect(
          isDesktopPathAllowedForRole('/dashboard', role, '20008958'),
        ).toBe(false);
        expect(
          isDesktopPathAllowedForRole(
            '/board/announcement/main',
            role,
            '20008958',
          ),
        ).toBe(false);
      },
    );

    test.each(['1', '2', '3', '4'] as const)(
      '로컬: 공지차단+주문전용 20008972면 role=%s 에서 /order·/customer만·대시보드 불가',
      async (role) => {
        const { isDesktopPathAllowedForRole } = await loadRouteAccess(
          '20008972',
          '20008958,20008972',
        );
        expect(
          isDesktopPathAllowedForRole('/order/register', role, '20008972'),
        ).toBe(true);
        expect(
          isDesktopPathAllowedForRole('/customer/management', role, '20008972'),
        ).toBe(true);
        expect(
          isDesktopPathAllowedForRole('/dashboard', role, '20008972'),
        ).toBe(false);
        expect(
          isDesktopPathAllowedForRole(
            '/board/announcement/main',
            role,
            '20008972',
          ),
        ).toBe(false);
      },
    );

    test('신규 통계: env userId 화이트리스트에 있으면 허용(role=1)', async () => {
      const { isDesktopPathAllowedForRole } = await loadRouteAccess(
        '20008972',
        undefined,
        '1001,1002',
      );
      expect(
        isDesktopPathAllowedForRole(
          toPath('statistics/new-statistics/tab1'),
          '1',
          undefined,
          '1001',
        ),
      ).toBe(true);
    });

    test('신규 통계: JWT userId가 숫자여도 화이트리스트 문자열과 일치하면 허용(role=1)', async () => {
      const { isDesktopPathAllowedForRole } = await loadRouteAccess(
        '20008972',
        undefined,
        '1001',
      );
      expect(
        isDesktopPathAllowedForRole(
          toPath('statistics/new-statistics/tab1'),
          '1',
          undefined,
          1001,
        ),
      ).toBe(true);
    });

    test('신규 통계: 화이트리스트에 없는 userId는 거부(role=1)', async () => {
      const { isDesktopPathAllowedForRole } = await loadRouteAccess(
        '20008972',
        undefined,
        '1001',
      );
      expect(
        isDesktopPathAllowedForRole(
          toPath('statistics/new-statistics/tab1'),
          '1',
          undefined,
          '9999',
        ),
      ).toBe(false);
    });

    test('신규 통계: env 미설정이면 userId와 무관하게 메뉴 규칙만(role=1)', async () => {
      const { isDesktopPathAllowedForRole } = await loadRouteAccess();
      expect(
        isDesktopPathAllowedForRole(
          toPath('statistics/new-statistics/tab1'),
          '1',
          undefined,
          '9999',
        ),
      ).toBe(true);
    });

    test('신규 통계: 화이트리스트 활성화 시 다른 statistics 하위는 그대로(role=1)', async () => {
      const { isDesktopPathAllowedForRole } = await loadRouteAccess(
        '20008972',
        undefined,
        '1001',
      );
      expect(
        isDesktopPathAllowedForRole(
          toPath('statistics/sales_revenue/tab1'),
          '1',
          undefined,
          '9999',
        ),
      ).toBe(true);
    });
  });

  describe('isMobilePrivatePathAllowed', () => {
    const roles = ['1', '2', '3', '4'] as const;
    const mobileCases = MOBILE_SEGMENTS.flatMap((segment) =>
      roles.map((role) => ({
        segment,
        role,
        expected: MOBILE_ALLOWED_BY_ROLE[role].has(segment),
      })),
    );

    test.each(mobileCases)(
      'role=%s mobile segment=%s -> %s',
      async ({ segment, role, expected }) => {
        const { isMobilePrivatePathAllowed } = await loadRouteAccess();
        const pathname = `${toPath(segment)}/__probe`;
        expect(isMobilePrivatePathAllowed(pathname, role)).toBe(expected);
      },
    );

    test('모바일 경로가 아니면 true', async () => {
      const { isMobilePrivatePathAllowed } = await loadRouteAccess();
      expect(isMobilePrivatePathAllowed(toPath('dashboard'), '1')).toBe(true);
    });

    test.each(['1', '2', '3', '4'])(
      '특수 계정이면 role=%s 에서 /mobile/order·/mobile/customer만 허용',
      async (role) => {
        const { isMobilePrivatePathAllowed } = await loadRouteAccess();
        expect(
          isMobilePrivatePathAllowed('/mobile/order/search', role, '20008958'),
        ).toBe(true);
        expect(
          isMobilePrivatePathAllowed(
            '/mobile/customer/management',
            role,
            '20008958',
          ),
        ).toBe(true);
        expect(
          isMobilePrivatePathAllowed('/mobile/dashboard', role, '20008958'),
        ).toBe(false);
      },
    );

    test.each(['1', '2', '3', '4'])(
      '공지차단이면 role=%s 에서 /board/announcement 직접 URL도 차단',
      async (role) => {
        const { isMobilePrivatePathAllowed } = await loadRouteAccess();
        expect(
          isMobilePrivatePathAllowed(
            '/board/announcement/main',
            role,
            '20008972',
          ),
        ).toBe(false);
      },
    );

    test.each(['1', '2', '3', '4'])(
      '공지CSV에 20008958 포함 시 모바일 order-only+공지 AND role=%s',
      async (role) => {
        const { isMobilePrivatePathAllowed } =
          await loadRouteAccess('20008977,20008958');
        expect(
          isMobilePrivatePathAllowed('/mobile/order/search', role, '20008958'),
        ).toBe(true);
        expect(
          isMobilePrivatePathAllowed(
            '/mobile/customer/__probe',
            role,
            '20008958',
          ),
        ).toBe(true);
        expect(
          isMobilePrivatePathAllowed('/mobile/dashboard', role, '20008958'),
        ).toBe(false);
        expect(
          isMobilePrivatePathAllowed(
            '/board/announcement/main',
            role,
            '20008958',
          ),
        ).toBe(false);
      },
    );

    test.each(['1', '2', '3', '4'] as const)(
      '로컬: 주문전용 20008972면 모바일 role=%s 에서 /mobile/order·/mobile/customer만',
      async (role) => {
        const { isMobilePrivatePathAllowed } = await loadRouteAccess(
          '20008972',
          '20008958,20008972',
        );
        expect(
          isMobilePrivatePathAllowed('/mobile/order/search', role, '20008972'),
        ).toBe(true);
        expect(
          isMobilePrivatePathAllowed(
            '/mobile/customer/management',
            role,
            '20008972',
          ),
        ).toBe(true);
        expect(
          isMobilePrivatePathAllowed('/mobile/dashboard', role, '20008972'),
        ).toBe(false);
      },
    );
  });

  describe('isOrderOnlyFranchiseAccount', () => {
    test.each([
      ['20008958', true],
      [' 20008958 ', true],
      ['20008972', false],
      ['20008958,20008959', false],
      ['', false],
      [undefined, false],
    ])(
      'env fallback만(20008958) franchiseIds=%p -> %p',
      async (franchiseIds, expected) => {
        const { isOrderOnlyFranchiseAccount } = await loadRouteAccess();
        expect(isOrderOnlyFranchiseAccount(franchiseIds)).toBe(expected);
      },
    );

    test('ORDER_ONLY CSV에 20008972 포함 시 단일 가맹이면 true', async () => {
      const { isOrderOnlyFranchiseAccount } = await loadRouteAccess(
        '20008972',
        '20008958,20008972',
      );
      expect(isOrderOnlyFranchiseAccount('20008972')).toBe(true);
      expect(isOrderOnlyFranchiseAccount('20008958')).toBe(true);
      expect(isOrderOnlyFranchiseAccount('20008972,20008958')).toBe(false);
    });
  });

  describe('default home helpers', () => {
    test('desktop 기본 홈 경로', async () => {
      const { getDefaultHomePathForRole } = await loadRouteAccess();
      expect(getDefaultHomePathForRole('1')).toBe('order/search');
      expect(getDefaultHomePathForRole('4')).toBe('order/search');
      expect(getDefaultHomePathForRole('2')).toBe('dashboard');
      expect(getDefaultHomePathForRole('3')).toBe('dashboard');
    });

    test('mobile 기본 홈 경로', async () => {
      const { getMobileDefaultHomePathForRole } = await loadRouteAccess();
      expect(getMobileDefaultHomePathForRole('1')).toBe('mobile/order/search');
      expect(getMobileDefaultHomePathForRole('2')).toBe('mobile/dashboard');
      expect(getMobileDefaultHomePathForRole('3')).toBe('mobile/dashboard');
      expect(getMobileDefaultHomePathForRole('4')).toBe('mobile/dashboard');
    });

    test('주문 전용 franchiseIds 전달 시 가드용 기본 홈', async () => {
      const { getDefaultHomePathForRole, getMobileDefaultHomePathForRole } =
        await loadRouteAccess('20008972', '20008958,20008972');
      expect(getDefaultHomePathForRole('2', '20008972')).toBe('order/register');
      expect(getDefaultHomePathForRole('3', '20008972')).toBe('order/register');
      expect(getDefaultHomePathForRole('1', '20008972')).toBe('order/search');
      expect(getDefaultHomePathForRole('4', '20008972')).toBe('order/search');
      expect(getMobileDefaultHomePathForRole('2', '20008972')).toBe(
        'mobile/order/search',
      );
      expect(getMobileDefaultHomePathForRole('4', '20008972')).toBe(
        'mobile/order/search',
      );
    });
  });
});

export {};
