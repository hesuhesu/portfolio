import { isVendor } from './role';
/** 검색 버튼으로 반영된 searchParams 기준으로 테이블 노출 여부 판단 */
export const canShowVendorSearchResults = (
  searchedCode: string | null | undefined,
  role?: string | number,
) => isVendor(role) || !!searchedCode;
