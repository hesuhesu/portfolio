// hooks/useResetAuth.ts
import { useAtom } from 'jotai';
import { emailInfo, gymInfo, jwtInfo } from '../state';
import { useQueryClient } from '@tanstack/react-query';

export const useResetAuth = () => {
  const qc = useQueryClient();
  const [, setJwt] = useAtom(jwtInfo);
  const [, setEmail] = useAtom(emailInfo);
  const [, setGym] = useAtom(gymInfo);

  const reset = () => {
    localStorage.removeItem('t-nectAccessToken');
    localStorage.removeItem('t-nectEmail');
    localStorage.removeItem('t-nectGym');
    localStorage.removeItem('t-nectAdm');
    localStorage.removeItem('t-nectMaster');
    sessionStorage.removeItem('login');
    sessionStorage.removeItem('hasShownLoginAlert');
    setJwt(null);
    setEmail(null);
    setGym(null);
    qc.removeQueries({ queryKey: ['postV1GymAdmSelect'] });
  };

  return { reset };
};
