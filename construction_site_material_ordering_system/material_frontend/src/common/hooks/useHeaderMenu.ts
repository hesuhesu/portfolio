import { useMemo } from 'react';
import { matchPath, useLocation } from 'react-router-dom';

export interface HeaderMenu {
  menu1: string;
  menu2: string;
}

const URL = (import.meta.env.VITE_URL_PATH || '').replace(/\/$/, '');

// 경로와 메뉴 매핑
const MENU_MAP: { path: string; menu1: string; menu2: string }[] = [
  { path: `${URL}/dashboard`, menu1: '대시보드', menu2: '대시보드' },
  { path: `${URL}/account-management`, menu1: '계정관리', menu2: '계정승인' },
  { path: `${URL}/mypage`, menu1: '마이페이지', menu2: '마이페이지' },
  {
    path: `${URL}/worksite-management`,
    menu1: '현장 관리',
    menu2: '현장 목록',
  },
  {
    path: `${URL}/worksite-management/detail/:id`,
    menu1: '현장 관리',
    menu2: '현장 상세',
  },
  {
    path: `${URL}/worksite-management/member/:id`,
    menu1: '현장 관리',
    menu2: '멤버 관리',
  },
  {
    path: `${URL}/worksite-management/vendor/:id`,
    menu1: '현장 관리',
    menu2: '거래처 관리',
  },
  {
    path: `${URL}/company-management`,
    menu1: '회사 관리',
    menu2: '회사 목록',
  },
  {
    path: `${URL}/company-management/detail/:id`,
    menu1: '회사 관리',
    menu2: '회사 상세',
  },
  {
    path: `${URL}/material-request`,
    menu1: '지급요청',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/material-register/tab-1`,
    menu1: '자재등록(자재 DATA)',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/material-register/tab-2`,
    menu1: '자재등록(자재 DATA)',
    menu2: '검색 실패 목록',
  },
  {
    path: `${URL}/purchase-request`,
    menu1: '구매요청',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/contact`,
    menu1: '문의하기',
    menu2: '문의내역',
  },
  {
    path: `${URL}/contact/detail/:id`,
    menu1: '문의하기',
    menu2: '문의 상세',
  },
  {
    path: `${URL}/search-management`,
    menu1: '검색 관리',
    menu2: '검색 실패 목록',
  },
];

// 경로와 메뉴 매핑
const EXPERIENCE_MENU_MAP: { path: string; menu1: string; menu2: string }[] = [
  { path: `${URL}/experience-dashboard`, menu1: '대시보드', menu2: '대시보드' },
  {
    path: `${URL}/experience-account-management`,
    menu1: '계정관리',
    menu2: '계정승인',
  },
  {
    path: `${URL}/experience-mypage`,
    menu1: '마이페이지',
    menu2: '마이페이지',
  },
  {
    path: `${URL}/experience-worksite-management`,
    menu1: '현장 관리',
    menu2: '현장 목록',
  },
  {
    path: `${URL}/experience-worksite-management/detail/:id`,
    menu1: '현장 관리',
    menu2: '현장 상세',
  },
  {
    path: `${URL}/experience-worksite-management/member/:id`,
    menu1: '현장 관리',
    menu2: '멤버 관리',
  },
  {
    path: `${URL}/experience-worksite-management/vendor/:id`,
    menu1: '현장 관리',
    menu2: '거래처 관리',
  },
  {
    path: `${URL}/experience-company-management`,
    menu1: '회사 관리',
    menu2: '회사 목록',
  },
  {
    path: `${URL}/experience-company-management/detail/:id`,
    menu1: '회사 관리',
    menu2: '회사 상세',
  },
  {
    path: `${URL}/experience-material-request`,
    menu1: '지급요청',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/experience-material-register/tab-1`,
    menu1: '자재등록(자재 DATA)',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/experience-material-register/tab-2`,
    menu1: '자재등록(자재 DATA)',
    menu2: '검색 실패 목록',
  },
  {
    path: `${URL}/experience-purchase-request`,
    menu1: '구매요청',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/experience-contact`,
    menu1: '문의하기',
    menu2: '문의내역',
  },
  {
    path: `${URL}/experience-contact/detail/:id`,
    menu1: '문의하기',
    menu2: '문의 상세',
  },
  {
    path: `${URL}/experience-search-management`,
    menu1: '검색 관리',
    menu2: '검색 실패 목록',
  },
];

// 경로와 메뉴 매핑
const MOBILE_MENU_MAP: { path: string; menu1: string; menu2: string }[] = [
  { path: `${URL}/m/dashboard`, menu1: '대시보드', menu2: '대시보드' },
  { path: `${URL}/m/account-management`, menu1: '계정관리', menu2: '계정승인' },
  { path: `${URL}/m/mypage`, menu1: '마이페이지', menu2: '마이페이지' },
  {
    path: `${URL}/m/worksite-management`,
    menu1: '현장 관리',
    menu2: '현장 목록',
  },
  {
    path: `${URL}/m/worksite-management/detail/:id`,
    menu1: '현장 관리',
    menu2: '현장 상세',
  },
  {
    path: `${URL}/m/worksite-management/member/:id`,
    menu1: '현장 관리',
    menu2: '멤버 관리',
  },
  {
    path: `${URL}/m/worksite-management/vendor/:id`,
    menu1: '현장 관리',
    menu2: '거래처 관리',
  },
  {
    path: `${URL}/m/company-management`,
    menu1: '회사 관리',
    menu2: '회사 목록',
  },
  {
    path: `${URL}/m/company-management/detail/:id`,
    menu1: '회사 관리',
    menu2: '회사 상세',
  },
  {
    path: `${URL}/m/material-request`,
    menu1: '지급요청',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/m/material-register/tab-1`,
    menu1: '자재등록(자재 DATA)',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/m/material-register/tab-2`,
    menu1: '자재등록(자재 DATA)',
    menu2: '검색 실패 목록',
  },
  {
    path: `${URL}/m/purchase-request`,
    menu1: '구매요청',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/m/contact`,
    menu1: '문의하기',
    menu2: '문의내역',
  },
  {
    path: `${URL}/m/contact/detail/:id`,
    menu1: '문의하기',
    menu2: '문의 상세',
  },
  {
    path: `${URL}/m/search-management`,
    menu1: '검색 관리',
    menu2: '검색 실패 목록',
  },
];

// 경로와 메뉴 매핑
const EXPERIENCE_MOBILE_MENU_MAP: {
  path: string;
  menu1: string;
  menu2: string;
}[] = [
  {
    path: `${URL}/m/experience-dashboard`,
    menu1: '대시보드',
    menu2: '대시보드',
  },
  {
    path: `${URL}/m/experience-worksite-management/detail/:id`,
    menu1: '현장 관리',
    menu2: '현장 상세',
  },
  {
    path: `${URL}/m/experience-worksite-management/member/:id`,
    menu1: '현장 관리',
    menu2: '멤버 관리',
  },
  {
    path: `${URL}/m/experience-worksite-management/vendor/:id`,
    menu1: '현장 관리',
    menu2: '거래처 관리',
  },
  {
    path: `${URL}/m/experience-material-request`,
    menu1: '지급요청',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/m/experience-material-register/tab-1`,
    menu1: '자재등록(자재 DATA)',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/m/experience-material-register/tab-2`,
    menu1: '자재등록(자재 DATA)',
    menu2: '검색 실패 목록',
  },
  {
    path: `${URL}/m/experience-purchase-request`,
    menu1: '구매요청',
    menu2: '요청 내역',
  },
  {
    path: `${URL}/m/experience-contact`,
    menu1: '문의하기',
    menu2: '문의내역',
  },
];

export const useHeaderMenu = (): HeaderMenu => {
  const location = useLocation();

  return useMemo(() => {
    const path = location.pathname;

    const matched = MENU_MAP.find((item) =>
      matchPath({ path: item.path, end: true }, path),
    );

    return matched
      ? { menu1: matched.menu1, menu2: matched.menu2 }
      : { menu1: '', menu2: '' };
  }, [location.pathname]);
};

export const useExperienceHeaderMenu = (): HeaderMenu => {
  const location = useLocation();

  return useMemo(() => {
    const path = location.pathname;

    const matched = EXPERIENCE_MENU_MAP.find((item) =>
      matchPath({ path: item.path, end: true }, path),
    );

    return matched
      ? { menu1: matched.menu1, menu2: matched.menu2 }
      : { menu1: '', menu2: '' };
  }, [location.pathname]);
};

export const useMobileHeaderMenu = (): HeaderMenu => {
  const location = useLocation();

  return useMemo(() => {
    const path = location.pathname;

    const matched = MOBILE_MENU_MAP.find((item) =>
      matchPath({ path: item.path, end: true }, path),
    );

    return matched
      ? { menu1: matched.menu1, menu2: matched.menu2 }
      : { menu1: '', menu2: '' };
  }, [location.pathname]);
};

export const useExperienceMobileHeaderMenu = (): HeaderMenu => {
  const location = useLocation();

  return useMemo(() => {
    const path = location.pathname;

    const matched = EXPERIENCE_MOBILE_MENU_MAP.find((item) =>
      matchPath({ path: item.path, end: true }, path),
    );

    return matched
      ? { menu1: matched.menu1, menu2: matched.menu2 }
      : { menu1: '', menu2: '' };
  }, [location.pathname]);
};
