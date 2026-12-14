import { menuItems, menuItems2, menuItems4 } from '../menuList';
import { URL } from './envPolicy';
import type { MenuLike } from './types';

function getFilteredMenuForRole(role: string): MenuLike[] {
  const base: MenuLike[] =
    role === '1'
      ? menuItems
      : role === '2' || role === '3'
        ? menuItems2
        : role === '4'
          ? menuItems4
          : [];
  return base.filter(
    (item) => !item.excludeRoles || (role && !item.excludeRoles.includes(role)),
  );
}

function collectAllowedPrefixes(menu: MenuLike[]): string[] {
  const set = new Set<string>();
  for (const item of menu) {
    set.add(item.path);
    if (item.activeUrls) {
      for (const u of item.activeUrls) set.add(u);
    }
    if (item.children) {
      for (const ch of item.children) {
        set.add(ch.path);
        if (ch.containUrl) {
          for (const u of ch.containUrl) set.add(u);
        }
      }
    }
  }
  return Array.from(set);
}

/** 메뉴에 없으나 role별로 허용되는 경로 (Revenues 등 메뉴·페이지 정책 불일치 보정) */
function getExtraPrefixesForRole(role: string): string[] {
  if (role === '1') {
    // 본부 메뉴에는 없으나 Revenues.tsx에서 role 1·2 허용 (본부 직접 URL)
    return [`${URL}/revenues`];
  }
  return [];
}

/** 설정·약관·퍼블리시 등 공통으로 열어 두는 경로 */
function desktopGlobalAllowPrefixes(): string[] {
  return [`${URL}/setup`, `${URL}/policy`, `${URL}/publish`];
}

/** 데스크톱 isDesktopPathAllowedForRole용 허용 prefix 목록 */
export function buildDesktopRoutePrefixes(role: string): string[] {
  const menu = getFilteredMenuForRole(role);
  return [
    ...collectAllowedPrefixes(menu),
    ...getExtraPrefixesForRole(role),
    ...desktopGlobalAllowPrefixes(),
  ];
}
