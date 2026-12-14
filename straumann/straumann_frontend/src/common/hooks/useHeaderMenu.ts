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
  {
    path: `${URL}/balance`,
    menu1: '거래 잔액 확인',
    menu2: '목록',
  },
  { path: `${URL}/transaction`, menu1: '거래 내역 조회', menu2: '목록' },
  { path: `${URL}/tax`, menu1: '세금계산서 내역 조회', menu2: '목록' },
  { path: `${URL}/contract/search`, menu1: '계약 조회', menu2: '목록' },
  { path: `${URL}/board`, menu1: '게시판', menu2: '목록' },
  { path: `${URL}/board/register`, menu1: '게시판', menu2: '등록' },
  { path: `${URL}/board/detail/:id`, menu1: '게시판', menu2: '상세' },
  { path: `${URL}/board/modify/:id`, menu1: '게시판', menu2: '수정' },
  { path: `${URL}/contract/management`, menu1: '계약 관리', menu2: '목록' },
  {
    path: `${URL}/contract/management/register`,
    menu1: '계약 관리',
    menu2: '등록',
  },
  {
    path: `${URL}/contract/management/detail/:id`,
    menu1: '계약 관리',
    menu2: '상세',
  },
  {
    path: `${URL}/contract/management/modify/:id`,
    menu1: '계약 관리',
    menu2: '수정',
  },
  {
    path: `${URL}/user/account/customer`,
    menu1: '사용자 계정 관리',
    menu2: '목록',
  },
  {
    path: `${URL}/user/account/manager`,
    menu1: '사용자 계정 관리',
    menu2: '목록',
  },
  {
    path: `${URL}/user/connection`,
    menu1: '사용자 접속/이용 통계',
    menu2: '목록',
  },
  {
    path: `${URL}/banner`,
    menu1: '배너 관리',
    menu2: '목록',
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
