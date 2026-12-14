export interface MenuItemChildren {
  path: string;
  label: string;
  containUrl?: string[];
  /** 이 메뉴가 노출되기 위한 franchiseCode 화이트리스트. 지정하지 않으면 모두 노출. */
  requiredFranchiseCodes?: string[];
}

// 메뉴 항목 타입 정의
interface MenuItem {
  path: string;
  label: string;
  className: string;
  children?: MenuItemChildren[];
  activeUrls?: string[];
  excludeRoles?: string[];
  /** 이 메뉴가 노출되기 위한 franchiseCode 화이트리스트. 지정하지 않으면 모두 노출. */
  requiredFranchiseCodes?: string[];
}

// 자식이 필요한 곳의 부모 className 에는 is_parent 를 붙이면 됩니다.

const URL = process.env.REACT_APP_URL_PATH ?? '';

// 본부
export const menuItems: MenuItem[] = [
  // { path: `${URL}/dashboard`, label: '대시보드', className: 'menu2a' },
  {
    path: `${URL}/order/search`,
    label: '주문조회',
    className: 'menu2b',
    activeUrls: [`${URL}/order/detail/search`],
  },
  {
    path: `${URL}/inventory/management`,
    label: '재고관리',
    className: 'menu1c',
  },
  {
    path: `${URL}/product/management`,
    label: '상품관리',
    className: 'menu2c is_parent',
    children: [
      {
        path: `${URL}/product/management`,
        label: '상품관리',
        containUrl: [`${URL}/product/management`],
      },
      { path: `${URL}/product/category`, label: '상품분류' },
      {
        path: `${URL}/product/bulk-update`,
        label: '일괄적용',
        containUrl: [`${URL}/product/bulk-update`],
      },
    ],
  },
  {
    path: `${URL}/incoming/search`,
    label: '입고조회',
    className: 'menu2d',
    activeUrls: [`${URL}/incoming/detail_hq`, `${URL}/incoming/register_hq`],
  },
  {
    path: `${URL}/sales/management`,
    label: '판매조회',
    className: 'menu2e',
    activeUrls: [`${URL}/sales/management`],
  },
  {
    path: `${URL}/repair/management`,
    label: '수리조회',
    className: 'menu2f',
    activeUrls: [`${URL}/repair/management/detail`],
  },
  {
    path: `${URL}/returns/management`,
    label: 'R 관리',
    className: 'menu2g',
    activeUrls: [`${URL}/returns/create`, `${URL}/returns/management`],
  },
  { path: `${URL}/franchise`, label: '가맹점관리', className: 'menu2h' },
  {
    path: `${URL}/deposit/deposit_search_hq`,
    label: '예치금/후입금 조회',
    className: 'menu2i is_parent',
    children: [
      { path: `${URL}/deposit/deposit_search_hq`, label: '예치금 조회' },
      { path: `${URL}/deposit/post_deposit_search_hq`, label: '후입금 조회' },
    ],
  },
  { path: `${URL}/hq_invoice`, label: '청구서 관리', className: 'menu2j' },
  { path: `${URL}/account/hq`, label: '계정 수락', className: 'menu2k' },
  { path: `${URL}/tax`, label: '세금계산서 발급조회', className: 'menu2l' },
  {
    path: `${URL}/statistics/new-statistics/tab1`,
    label: '통계',
    className: 'menu2m is_parent',
    activeUrls: [
      `${URL}/statistics/sales_revenue/tab1`,
      `${URL}/statistics/sales_revenue/tab2_1`,
      `${URL}/statistics/sales_revenue/tab2_2`,
      `${URL}/statistics/sales_revenue/tab3`,
      `${URL}/statistics/customer/tab1`,
      `${URL}/statistics/customer/tab2_1`,
      `${URL}/statistics/customer/tab2_2`,
      `${URL}/statistics/new-statistics/tab1`,
      `${URL}/statistics/new-statistics/tab2`,
      `${URL}/statistics/new-statistics/tab3`,
      `${URL}/statistics/new-statistics/tab4`,
      `${URL}/statistics/new-statistics/tab5`,
      `${URL}/statistics/new-statistics/tab6`,
    ],
    children: [
      {
        path: `${URL}/statistics/new-statistics/tab1`,
        label: '매출입 통계',
        containUrl: [
          `${URL}/statistics/new-statistics/tab1`,
          `${URL}/statistics/new-statistics/tab2`,
          `${URL}/statistics/new-statistics/tab3`,
          `${URL}/statistics/new-statistics/tab4`,
          `${URL}/statistics/new-statistics/tab5`,
          `${URL}/statistics/new-statistics/tab6`,
        ],
      },
      {
        path: `${URL}/statistics/sales_revenue/tab1`,
        label: '매출입 통계(구)',
        containUrl: [
          `${URL}/statistics/sales_revenue/tab1`,
          `${URL}/statistics/sales_revenue/tab2_1`,
          `${URL}/statistics/sales_revenue/tab2_2`,
          `${URL}/statistics/sales_revenue/tab3`,
        ],
      },
      {
        path: `${URL}/statistics/customer/tab1`,
        label: '고객 통계',
        containUrl: [
          `${URL}/statistics/customer/tab1`,
          `${URL}/statistics/customer/tab2_1`,
          `${URL}/statistics/customer/tab2_2`,
        ],
      },
    ],
  },
  {
    path: `${URL}/board/announcement/main`,
    label: '게시판',
    className: 'menu2o is_parent',
    children: [
      {
        path: `${URL}/board/announcement/main`,
        label: '공지사항',
        containUrl: [
          `${URL}/board/announcement/detail`,
          `${URL}/board/announcement/modify`,
          `${URL}/board/announcement/register`,
        ],
      },
      {
        path: `${URL}/board/survey/management_hq`,
        label: '설문조사',
        containUrl: [
          `${URL}/board/survey/management`,
          `${URL}/board/survey/register`,
          `${URL}/board/survey/input`,
          `${URL}/board/survey/answer`,
          `${URL}/board/survey/result`,
          `${URL}/board/survey/modify`,
        ],
      },
      {
        path: `${URL}/board/library/main`,
        label: '자료실',
        containUrl: [
          `${URL}/board/library/detail`,
          `${URL}/board/library/modify`,
          `${URL}/board/library/register`,
        ],
      },
      {
        path: `${URL}/board/qna/main`,
        label: '1:1 문의',
        containUrl: [
          `${URL}/board/qna/detail`,
          `${URL}/board/qna/modify`,
          `${URL}/board/qna/register`,
        ],
      },
    ],
  },
  {
    path: `${URL}/hq_processing`,
    label: '본부 처리 내역',
    className: 'menu2r',
  },
  {
    path: `${URL}/service-journey-rollback`,
    label: '여정 롤백',
    className: 'menu2r',
  },
  {
    path: `${URL}/app/ema_manage/tab1`,
    label: '청취기록 문항 관리',
    className: 'menu2s',
    activeUrls: [
      `${URL}/app/ema_manage/tab2`,
      `${URL}/app/ema_manage/tab3`,
      `${URL}/app/ema_manage/tab4`,
    ],
  },
  // { path: `${URL}/setup`, label: '설정', className: 'menu2p' },
];

// 가맹점
export const menuItems2: MenuItem[] = [
  {
    path: `${URL}/dashboard`,
    label: '대시보드',
    className: 'menu1a is_parent',
    children: [
      { path: `${URL}/dashboard`, label: '대시보드' },
      { path: `${URL}/schedule`, label: '일정관리' },
    ],
  },
  {
    path: `${URL}/customer/register`,
    label: '고객관리',
    className: 'menu1b is_parent',
    children: [
      { path: `${URL}/customer/register`, label: '고객등록' },
      {
        path: `${URL}/customer/management`,
        label: '고객조회',
        containUrl: [`${URL}/customer/management`],
      },
      { path: `${URL}/customer/merge`, label: '중복고객 병합' },
      { path: `${URL}/customer/upload`, label: '고객자료 업로드' },
    ],
  },
  {
    path: `${URL}/order/register`,
    label: '주문관리',
    className: 'menu1d is_parent',
    children: [
      { path: `${URL}/order/register`, label: '주문등록' },
      {
        path: `${URL}/order/management`,
        label: '주문목록',
        containUrl: [`${URL}/order/management`],
      },
    ],
    activeUrls: [
      `${URL}/order/success`,
      `${URL}/order/cancel`,
      `${URL}/order/management/detail`,
    ],
  },
  {
    path: `${URL}/inventory/management`,
    label: '재고관리',
    className: 'menu1c',
  },
  {
    path: `${URL}/incoming/management`,
    label: '입고관리',
    className: 'menu1f',
    activeUrls: [
      `${URL}/incoming/management`,
      `${URL}/incoming/detail`,
      `${URL}/incoming/modify`,
      `${URL}/incoming/register`,
    ],
  },
  { path: `${URL}/product/management`, label: '상품조회', className: 'menu1e' },
  { path: `${URL}/sales/management`, label: '판매조회', className: 'menu1g' },
  {
    path: `${URL}/repair/management`,
    label: '수리조회',
    className: 'menu1h',
    activeUrls: [`${URL}/repair/management/detail`],
  },
  {
    path: `${URL}/returns/management`,
    label: 'R 관리',
    className: 'menu1i',
    activeUrls: [`${URL}/returns/create`, `${URL}/returns/management`],
  },
  { path: `${URL}/trial`, label: 'T 관리', className: 'menu1j' },
  {
    path: `${URL}/sms/management`,
    label: '자동문자 발송관리',
    className: 'menu1k is_parent',
    children: [
      { path: `${URL}/sms/management`, label: '자동발송 관리' },
      { path: `${URL}/sms/detail`, label: '저장문구 관리' },
      {
        path: `${URL}/sms/kakao`,
        label: '카카오 메시지 관리',
        requiredFranchiseCodes: ['H', 'HH'],
      },
    ],
  },
  {
    path: `${URL}/deposit/deposit_search`,
    label: '예치금/후입금',
    className: 'menu1l is_parent',
    children: [
      { path: `${URL}/deposit/deposit_search`, label: '예치금 조회' },
      { path: `${URL}/deposit/post_deposit_search`, label: '후입금 조회' },
    ],
  },
  {
    path: `${URL}/bill/insurance`,
    label: '건강보험 급여관리',
    className: 'menu1s is_parent',
    children: [
      {
        path: `${URL}/bill/insurance`,
        label: '건강보험 급여관리',
        containUrl: [`${URL}/bill/insurance`],
      },
      {
        path: `${URL}/insurance/accessory/management`,
        label: '보청기 구입 급여 청구',
        containUrl: [`${URL}/insurance/accessory/detail`],
      },
      {
        path: `${URL}/insurance/device/management`,
        label: '후기 적합관리 급여 청구',
        containUrl: [`${URL}/insurance/device/detail`],
      },
    ],
  },
  {
    path: `${URL}/bill/search/invoice`,
    label: '청구서/명세서 조회',
    className: 'menu1m',
    activeUrls: [`${URL}/bill/search/invoice`, `${URL}/bill/search/spec`],
    excludeRoles: ['3'],
  },
  { path: `${URL}/account/franchise`, label: '계정수락', className: 'menu1o' },
  {
    path: `${URL}/incentive`,
    label: '인센티브조회',
    className: 'menu1p',
    excludeRoles: ['3'],
  },
  {
    path: `${URL}/revenues/sales_revenue/tab1`,
    label: '매출입 현황',
    className: 'menu1q is_parent',
    activeUrls: [
      `${URL}/revenues/sales_revenue/tab1`,
      `${URL}/revenues/sales_revenue/tab1/detail/col`,
      `${URL}/revenues/sales_revenue/tab1/detail/row`,
      `${URL}/revenues/management`,
    ],
    children: [
      {
        path: `${URL}/revenues/sales_revenue/tab1`,
        label: '매출입 현황',
        containUrl: [
          `${URL}/revenues/sales_revenue/tab1`,
          `${URL}/revenues/sales_revenue/tab1/detail/col`,
          `${URL}/revenues/sales_revenue/tab1/detail/row`,
        ],
      },
      { path: `${URL}/revenues/management`, label: '매입관리' },
    ],
  },
  {
    path: `${URL}/board/announcement/main`,
    label: '게시판',
    className: 'menu1r is_parent',
    children: [
      {
        path: `${URL}/board/announcement/main`,
        label: '공지사항',
        containUrl: [
          `${URL}/board/announcement/detail`,
          `${URL}/board/announcement/modify`,
          `${URL}/board/announcement/register`,
        ],
      },
      {
        path: `${URL}/board/survey/management`,
        label: '설문조사',
        containUrl: [
          `${URL}/board/survey/management`,
          `${URL}/board/survey/register`,
          `${URL}/board/survey/input`,
          `${URL}/board/survey/answer`,
          `${URL}/board/survey/result`,
          `${URL}/board/survey/modify`,
        ],
      },
      {
        path: `${URL}/board/library/main`,
        label: '자료실',
        containUrl: [
          `${URL}/board/library/detail`,
          `${URL}/board/library/modify`,
          `${URL}/board/library/register`,
        ],
      },
      {
        path: `${URL}/board/qna/main`,
        label: '1:1 문의',
        containUrl: [
          `${URL}/board/qna/detail`,
          `${URL}/board/qna/modify`,
          `${URL}/board/qna/register`,
        ],
      },
    ],
  },
];

// 제조사용 (Manufacturer - role=4)
export const menuItems4: MenuItem[] = [
  {
    path: `${URL}/order/search`,
    label: '주문관리/처리',
    className: 'menu2b',
    activeUrls: [`${URL}/order/detail/search`],
  },
];
