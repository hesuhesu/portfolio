import { useSetAtom } from 'jotai';
import {
  franchiseBankAtom,
  franchiseCodeAtom,
  franchiseIdAtom,
  franchiseNameAtom,
  hqFranchiseBankAtom,
  hqFranchiseCodeAtom,
  hqFranchiseIdAtom,
  hqFranchiseNameAtom,
  jwtInfo,
} from '../state';
import { FRANCHISE_ID_STORAGE_KEY } from './useFranchiseIdForFilter';

export const useResetData = () => {
  const setJwt = useSetAtom(jwtInfo);
  const setSelectedFranchiseId = useSetAtom(franchiseIdAtom);
  const setSelectFranchiseName = useSetAtom(franchiseNameAtom);
  const setSelectFranchiseBank = useSetAtom(franchiseBankAtom);
  const setSelectFranchiseCode = useSetAtom(franchiseCodeAtom);
  const setSelectHqFranchiseId = useSetAtom(hqFranchiseIdAtom);
  const setSelectHqFranchiseName = useSetAtom(hqFranchiseNameAtom);
  const setSelectHqFranchiseBank = useSetAtom(hqFranchiseBankAtom);
  const setSelectHqFranchiseCode = useSetAtom(hqFranchiseCodeAtom);

  const resetData = () => {
    localStorage.removeItem('hanahearing_accessToken');
    localStorage.removeItem('hanahearing_refreshToken');
    localStorage.removeItem(FRANCHISE_ID_STORAGE_KEY);
    // localStorage.removeItem('toast'); -> 필요 시 로그아웃에 적용
    localStorage.removeItem('recentEvents');
    localStorage.removeItem('hanahearing_termsAgreed');
    setJwt(null);
    setSelectedFranchiseId(null);
    setSelectFranchiseName('');
    setSelectFranchiseBank('');
    setSelectFranchiseCode('');
    setSelectHqFranchiseId(null);
    setSelectHqFranchiseName('');
    setSelectHqFranchiseBank('');
    setSelectHqFranchiseCode('');
  };

  return { resetData };
};
