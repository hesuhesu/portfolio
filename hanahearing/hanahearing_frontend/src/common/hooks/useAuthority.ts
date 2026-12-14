import { useAtomValue } from 'jotai';
import { franchiseIdAtom, jwtInfo, printAuthorityListInfo } from '../state';
import { useLocation } from 'react-router-dom';

// 공통 로직
export const useAuthority = (type: 'EXCEL' | 'PDF'): boolean => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const printAuthorityList = useAtomValue(printAuthorityListInfo);
  const location = useLocation();

  // role === "1" 이면 무조건 허용
  if (
    jwt?.role === '1' ||
    printAuthorityList?.find((item) => item.franchiseId == 9999)
  )
    return true;

  // 해당 가맹점의 권한 찾기
  const target = printAuthorityList?.find(
    (item) => item.franchiseId === franchiseId,
  );

  if (!target) return false;

  // customer/management 페이지에서 role === "3" 이면 거부
  if (location.pathname.includes('/customer/management') && jwt?.role === '3') {
    return false;
  }

  // authorityList 안에 type 이 존재하면 true
  return target.authorityList.some((auth) => auth.authorityName === type);
};
