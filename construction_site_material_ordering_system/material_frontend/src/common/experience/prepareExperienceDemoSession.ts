import base64 from 'base-64';
import { getDefaultStore } from 'jotai';
import type {
  GetMyPageForm,
  GetMyPageFormSitesList,
} from '../../interface/mypage';
import { jwtInfo, siteInfo, siteListInfo } from '../state';
import { clearExperienceNotifications } from './experienceNotificationStore';
import {
  EXPERIENCE_DEMO_SITE_ID,
  forceReseedExperienceWorksiteDemo,
} from '../../page/desktop/experience-worksite-management/_local/worksiteLocalStore';
import { forceReseedMaterialRegisterExperienceDemo } from '../../page/desktop/experience-material-register/_local/materialRegisterExperienceStore';
import { forceReseedMaterialRequestExperienceDemo } from '../../page/desktop/experience-material-request/_local/materialRequestExperienceStore';
import { forceReseedPurchaseExperienceDemo } from '../../page/desktop/experience-purchase-request/_local/purchaseExperienceStore';
import { computeExperienceMaterialCatalogTotalPrice } from '../../page/desktop/experience-material-register/_local/materialRegisterExperienceStore';

export const EXPERIENCE_MODE_LS_KEY = 'cmos_exp_mode';
export const EXPERIENCE_JWT_LS_KEY = 'cmos_exp_jwt';
export const EXPERIENCE_SITE_LIST_LS_KEY = 'cmos_exp_site_list';
const DASHBOARD_KEY = 'cmos_exp_dashboard_v1';

/** authCheck가 통과하도록 만료가 먼 미래인 JWT 형태 문자열 */
const buildDemoAccessToken = () => {
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 365;
  const payload = JSON.stringify({ exp });
  const segment = base64
    .encode(payload)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${segment}.experience-demo`;
};

/** 체험 LS·atom에 쓰는 데모 현장 (siteId 불일치 방지) */
export const getExperienceDemoSiteRow = (): GetMyPageFormSitesList => ({
  siteId: EXPERIENCE_DEMO_SITE_ID,
  siteName: '자재 요청관리 체험하기 현장',
  role: '3',
  teamId: 3,
  teamName: '체험 1팀',
  job: '',
  status: '1',
  siteStatus: '1',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

const demoJwtPayload = (): GetMyPageForm => {
  const site = getExperienceDemoSiteRow();
  return {
    uid: 999001,
    uname: '체험 사용자',
    uphone: '01000000000',
    uemail: 'experience-demo@example.com',
    ulevel: '3',
    companyName: '체험 건설사 (데모)',
    hasCompany: true,
    ceoName: '대표',
    isAdmin: false,
    /** useRole: isCEO가 true면 현장 role(3)보다 우선해 level 2로 고정됨 → 체험은 책임관리자(3)만 사용 */
    isCEO: false,
    companyInfo: { companyId: 1 },
    sites: {
      totalCount: 1,
      list: [site],
    },
  };
};

const seedDashboardDemo = () => {
  const sid = String(EXPERIENCE_DEMO_SITE_ID);
  const catalogTotalPrice = computeExperienceMaterialCatalogTotalPrice(
    EXPERIENCE_DEMO_SITE_ID,
  );
  const payload = {
    admin: {
      usage: {
        usageCompanyCount: 8,
        activeSiteCount: 5,
        waitingInquiryCount: 1,
        waitingCompanyCount: 2,
        usageMemberCount: 42,
      },
      totalRequest: { yesterdayTotalRequest: 15, todayTotalRequest: 3 },
      totalPayment: {
        yesterdayTotalPaymentAmount: 12800000,
        todayTotalPaymentAmount: 2100000,
      },
    },
    manager: {
      [sid]: {
        /** overview 카운트는 자재요청/구매요청 LS에서 실시간 계산 */
        /** 멤버·팀 수는 worksite LS에서 실시간 재계산 */
        member: {
          level3UserCount: 3,
          level4UserCount: 1,
          level5UserCount: 2,
          teamCount: 3,
          waitingCount: 0,
          returnedCount: 0,
          yesterdayWaitingCount: 0,
          yesterdayLevel5UserCount: 1,
        },
        overlap: {
          todayOverlapRequestCount: 0,
          yesterdayOverlapRequestCount: 1,
          todayOverlapRequestAmount: 0,
          // 실데이터: 중복 요청 의심 1건 / 500,000원
          yesterdayOverlapRequestAmount: 500000,
          theDayBeforeYesterdayOverlapRequestCount: 0,
          theDayBeforeYesterdayOverlapRequestAmount: 0,
        },
        /** 자재 DATA initial_qty×단가 합 — 대시보드도 동일 식으로 실시간 재계산 */
        materialPrice: {
          todayMaterialDataPrice: catalogTotalPrice,
          yesterdayMaterialDataPrice: catalogTotalPrice,
          theDayBeforeYesterdayMaterialDataPrice: catalogTotalPrice,
        },
        /** 자재요청+구매요청(취소 제외) 건수와 동일 */
        totalRequest: {
          yesterdayTotalRequest: 6,
          todayTotalRequest: 2,
          theDayBeforeYesterdayTotalRequest: 5,
        },
        /** 지급완료 건 금액 합(자재 price + 구매 amount)과 동일 */
        totalPayment: {
          /** 지급완료 샘플(720002): 단가 120000 × 수량 10 */
          yesterdayTotalPaymentAmount: 1200000,
          todayTotalPaymentAmount: 0,
          theDayBeforeYesterdayTotalPaymentAmount: 7600000,
        },
        overPayment: [
          {
            todayOverPaymentCount: 0,
            yesterdayPaymentCount: 0,
            todayOverPaymentAmount: 0,
            // 실데이터: 과지급 품목 2개 / 23,424,000원
            yesterdayOverPaymentCount: 2,
            theDayBeforeYesterdayOverPaymentCount: 0,
            yesterdayOverPaymentAmount: 23424000,
            theDayBeforeYesterdayOverPaymentAmount: 0,
          },
        ],
      },
    },
  };
  localStorage.setItem(DASHBOARD_KEY, JSON.stringify(payload));
};

export type PrepareExperienceDemoOptions = {
  /** true면 이미 저장된 accessToken(예: 테스트 로그인 API)을 덮어쓰지 않음 */
  preserveAccessToken?: boolean;
};

/**
 * 랜딩「이대리 체험하기」 클릭 시: 로컬 더미 시드 + 체험용 JWT + site / jwt atom
 */
export const prepareExperienceDemoSession = (
  options?: PrepareExperienceDemoOptions,
) => {
  forceReseedExperienceWorksiteDemo(1);
  forceReseedMaterialRegisterExperienceDemo();
  forceReseedMaterialRequestExperienceDemo();
  forceReseedPurchaseExperienceDemo();
  seedDashboardDemo();
  clearExperienceNotifications();

  localStorage.setItem(EXPERIENCE_MODE_LS_KEY, '1');

  const site = getExperienceDemoSiteRow();
  localStorage.setItem('site', JSON.stringify(site));

  if (!options?.preserveAccessToken) {
    localStorage.setItem('material_accessToken', buildDemoAccessToken());
  }

  const jwt = demoJwtPayload();
  /** 새로고침 시 체험 계정 복구용 */
  localStorage.setItem(EXPERIENCE_JWT_LS_KEY, JSON.stringify(jwt));
  localStorage.setItem(
    EXPERIENCE_SITE_LIST_LS_KEY,
    JSON.stringify(jwt.sites.list ?? []),
  );
  const store = getDefaultStore();
  store.set(jwtInfo, jwt);
  store.set(siteListInfo, jwt.sites.list);
  store.set(siteInfo, site);
};

/** 새로고침 등으로 atom 초기화됐을 때, 체험 계정을 localStorage에서 복구 */
export const rehydrateExperienceDemoAtoms = () => {
  try {
    const jwtRaw = localStorage.getItem(EXPERIENCE_JWT_LS_KEY);
    const siteRaw = localStorage.getItem('site');
    const listRaw = localStorage.getItem(EXPERIENCE_SITE_LIST_LS_KEY);

    if (!jwtRaw || !siteRaw) return false;

    const jwt = JSON.parse(jwtRaw) as GetMyPageForm;
    const site = getExperienceDemoSiteRow();
    localStorage.setItem('site', JSON.stringify(site));
    const list =
      (listRaw
        ? (JSON.parse(listRaw) as GetMyPageFormSitesList[])
        : jwt?.sites?.list) ?? [];

    const store = getDefaultStore();
    store.set(jwtInfo, jwt);
    store.set(siteListInfo, list);
    store.set(siteInfo, site);
    return true;
  } catch {
    return false;
  }
};

export const clearExperienceModeFlag = () => {
  localStorage.removeItem(EXPERIENCE_MODE_LS_KEY);
  localStorage.removeItem(EXPERIENCE_JWT_LS_KEY);
  localStorage.removeItem(EXPERIENCE_SITE_LIST_LS_KEY);
};

export const isExperienceDemoMode = () =>
  typeof window !== 'undefined' &&
  localStorage.getItem(EXPERIENCE_MODE_LS_KEY) === '1';
