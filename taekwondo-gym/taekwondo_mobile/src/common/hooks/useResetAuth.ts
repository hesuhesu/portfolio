// hooks/useResetAuth.ts
import { useAtom } from 'jotai';
import { emailInfo, gymInfo, jwtInfo } from '../state';

export const useResetAuth = () => {
  const [, setJwt] = useAtom(jwtInfo);
  const [, setEmail] = useAtom(emailInfo);
  const [, setGym] = useAtom(gymInfo);

  const reset = () => {
    localStorage.removeItem('t-nectAccessToken');
    localStorage.removeItem('t-nectEmail');
    localStorage.removeItem('t-nectGym');
    setJwt(null);
    setEmail(null);
    setGym(null);
  };

  return { reset };
};
