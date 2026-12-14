// hooks/useResetAuth.ts
import { useAtom } from 'jotai';
import { jwtInfo } from '../state';

export const useResetAuth = () => {
  const [, setJwt] = useAtom(jwtInfo);

  const reset = () => {
    localStorage.removeItem('angel_accessToken');
    localStorage.removeItem('angel_email');
    setJwt(null);
  };

  return { reset };
};
