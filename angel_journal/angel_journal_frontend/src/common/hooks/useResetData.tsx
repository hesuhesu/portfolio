import { useSetAtom } from 'jotai';
import { disconnectMedicalWaitingSse } from '../../hooks/medical-survey/useMedicalWaitingSse';
import { jwtInfo, kioJwtInfo, kioSchoolInfo, schoolInfo } from '../state';
import useGoToNavigation from './useGoToNavigation';

export const useResetData = (url: string = 'default') => {
  const setJwt = useSetAtom(jwtInfo);
  const setSchool = useSetAtom(schoolInfo);
  const setKioJwt = useSetAtom(kioJwtInfo);
  const setKioSchool = useSetAtom(kioSchoolInfo);

  const { goToNavigation } = useGoToNavigation();

  const resetData = () => {
    // 토큰 삭제·화면 이동 전 SSE detach (서버 좀비 연결 방지)
    disconnectMedicalWaitingSse();

    if (url === 'default') {
      localStorage.removeItem('angel_accessToken');
      localStorage.removeItem('schoolOid');
      localStorage.removeItem('schoolSub');
      setJwt(null);
      setSchool(null);
    }
    if (url === 'kio') {
      localStorage.removeItem('kio_angel_accessToken');
      localStorage.removeItem('kio_schoolOid');
      localStorage.removeItem('kio_schoolSub');
      setKioJwt(null);
      setKioSchool(null);
    }

    goToNavigation('login', {}, false);
  };

  return { resetData };
};
