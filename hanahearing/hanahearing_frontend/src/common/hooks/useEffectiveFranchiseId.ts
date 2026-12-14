import { useAtomValue } from 'jotai';
import { franchiseIdAtom, hqFranchiseIdAtom, jwtInfo } from '../state';

/**
 * 필터/검색 시 사용할 실제 franchiseId.
 * 본부(role === '1'): 파라미터(URL·폼) 값 사용, 없으면 hqFranchiseIdAtom 사용.
 * 가맹점(role !== '1'): 헤더 셀렉트(franchiseIdAtom) 우선, 없으면 파라미터 사용.
 * - API enabled 조건·재조회 시 role별 atom 기준으로 동작하도록 할 때 사용.
 */
export function useEffectiveFranchiseId(
  franchiseIdFromParam: number | string | null | undefined,
): number | null {
  const jwt = useAtomValue(jwtInfo);
  const franchiseIdFromAtom = useAtomValue(franchiseIdAtom);
  const hqFranchiseIdFromAtom = useAtomValue(hqFranchiseIdAtom);

  if (jwt?.role === '1') {
    const fromParam =
      franchiseIdFromParam === undefined || franchiseIdFromParam === null
        ? null
        : Number(franchiseIdFromParam);
    if (fromParam !== null && !Number.isNaN(fromParam)) return fromParam;
    return hqFranchiseIdFromAtom != null ? hqFranchiseIdFromAtom : null;
  }

  if (franchiseIdFromAtom != null) {
    return Number(franchiseIdFromAtom);
  }

  if (
    franchiseIdFromParam === undefined ||
    franchiseIdFromParam === null ||
    franchiseIdFromParam === ''
  ) {
    return null;
  }
  const n = Number(franchiseIdFromParam);
  return Number.isNaN(n) ? null : n;
}
