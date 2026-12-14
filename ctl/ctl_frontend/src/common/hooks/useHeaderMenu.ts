/**
 * @file 헤더 브레드크럼 — 현재 pathname → local_nav 메뉴 라벨
 * @description RouterConfig PrivateLayout 하위 경로와 Menu.tsx 라벨 정합
 * @see router/RouterConfig.tsx
 * @see common/layout/private/Menu.tsx
 */
import { useMemo } from 'react';
import { matchPath, useLocation } from 'react-router-dom';

export interface HeaderMenu {
  menu1: string;
  menu2?: string;
  menu3?: string;
  menu4?: string;
}

const URL = (import.meta.env.VITE_BASE_URL || '').replace(/\/$/, '');

type MenuMapItem = {
  path: string;
  menu1: string;
  menu2?: string;
  menu3?: string;
  menu4?: string;
};

/** 구체적인 경로를 앞에 둠 — find 시 가장 깊은 매칭 우선 */
const MENU_MAP: MenuMapItem[] = [
  /** 공통 룰 관리 */
  {
    path: `${URL}/common-role-management/role-management/register`,
    menu1: '공통 룰 관리',
    menu2: '룰 관리',
    menu3: '등록',
  },
  {
    path: `${URL}/common-role-management/role-management/modify/:id`,
    menu1: '공통 룰 관리',
    menu2: '룰 관리',
    menu3: '수정',
  },
  {
    path: `${URL}/common-role-management/role-management/detail/:id`,
    menu1: '공통 룰 관리',
    menu2: '룰 관리',
    menu3: '상세',
  },
  {
    path: `${URL}/common-role-management/role-management`,
    menu1: '공통 룰 관리',
    menu2: '룰 관리',
  },
  {
    path: `${URL}/common-role-management/role-score-weight-setting`,
    menu1: '공통 룰 관리',
    menu2: '룰별 스코어/가중치 설정',
  },
  {
    path: `${URL}/common-role-management/risk-level-setting`,
    menu1: '공통 룰 관리',
    menu2: '위험도 등급 설정',
  },

  /** 특이사항 */
  {
    path: `${URL}/significant/judgment-log/detail/:id`,
    menu1: '특이사항',
    menu2: '판단로그',
    menu3: '상세',
  },
  {
    path: `${URL}/significant/judgment-log`,
    menu1: '특이사항',
    menu2: '판단로그',
  },
  {
    path: `${URL}/significant/company-instructions/register`,
    menu1: '특이사항',
    menu2: '업체 지시사항',
    menu3: '등록',
  },
  {
    path: `${URL}/significant/company-instructions/modify/:id`,
    menu1: '특이사항',
    menu2: '업체 지시사항',
    menu3: '수정',
  },
  {
    path: `${URL}/significant/company-instructions/detail/:id`,
    menu1: '특이사항',
    menu2: '업체 지시사항',
    menu3: '상세',
  },
  {
    path: `${URL}/significant/company-instructions`,
    menu1: '특이사항',
    menu2: '업체 지시사항',
  },

  /** 선적서류 관리 */
  {
    path: `${URL}/shipping-document-management/shipping-document-upload`,
    menu1: '선적서류 관리',
    menu2: '선적서류 업로드(OCR)',
  },
  {
    path: `${URL}/shipping-document-management/shipping-document-history`,
    menu1: '선적서류 관리',
    menu2: '선적서류 내역',
  },
  {
    path: `${URL}/shipping-document-management/declaration-upload`,
    menu1: '선적서류 관리',
    menu2: '신고서 업로드',
  },
  {
    path: `${URL}/shipping-document-management/sebon-file-upload`,
    menu1: '선적서류 관리',
    menu2: '세번 파일 업로드',
  },

  /** 업무 진행 현황 */
  {
    path: `${URL}/work-process-status/detail/:id`,
    menu1: '업무 진행 현황',
    menu2: '상세',
  },
  {
    path: `${URL}/work-process-status/final-results`,
    menu1: '업무 진행 현황',
    menu2: '최종 결과지',
  },
  {
    path: `${URL}/work-process-status`,
    menu1: '업무 진행 현황',
    menu2: '검증 건 목록',
  },

  /** 승인 관리 */
  {
    path: `${URL}/approval-management/approval-processing`,
    menu1: '승인 관리',
    menu2: '승인 처리',
  },
  {
    path: `${URL}/approval-management/approval-log`,
    menu1: '승인 관리',
    menu2: '승인 로그',
  },

  /** 1depth 메뉴 */
  { path: `${URL}/mainpage`, menu1: '메인페이지' },
  { path: `${URL}/daily-report`, menu1: '데일리 리포트' },
  { path: `${URL}/user-management`, menu1: '사용자 관리' },
  { path: `${URL}/business-management`, menu1: '업체 관리' },
  { path: `${URL}/terms-of-service`, menu1: '서비스 이용약관' },
  { path: `${URL}/privacy-policy`, menu1: '개인정보 처리방침' },
];

export const useHeaderMenu = (): HeaderMenu => {
  const location = useLocation();

  return useMemo(() => {
    const pathname = location.pathname;

    const matched = MENU_MAP.find((item) =>
      matchPath({ path: item.path, end: false }, pathname),
    );

    return matched
      ? {
          menu1: matched.menu1,
          menu2: matched.menu2,
          menu3: matched.menu3,
          menu4: matched.menu4,
        }
      : { menu1: '', menu2: '', menu3: '', menu4: '' };
  }, [location.pathname]);
};
