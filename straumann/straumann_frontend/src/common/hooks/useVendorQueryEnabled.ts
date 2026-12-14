import { useAtomValue } from 'jotai';
import { jwtInfo } from '../state';
import { isVendor } from '../utils/role';

/** 거래처(code) 선택 전에는 목록 API를 호출하지 않음. 고객(role 3)은 토큰 기준 조회 */
export const useVendorQueryEnabled = (
  code: string | null | undefined,
  baseEnabled = true,
) => {
  const jwt = useAtomValue(jwtInfo);

  if (!baseEnabled) return false;
  if (isVendor(jwt?.role)) return true;
  return !!code;
};
