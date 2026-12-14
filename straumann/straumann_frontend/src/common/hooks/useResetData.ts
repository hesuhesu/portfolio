import { useQueryClient } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import { jwtInfo } from '../state';

export const useResetData = () => {
  const setJwt = useSetAtom(jwtInfo);
  const queryClient = useQueryClient();

  const resetData = () => {
    localStorage.removeItem('straumann_accessToken');

    // localStorage.removeItem('toast'); -> 필요 시 로그아웃에 적용
    setJwt(null);
    queryClient.clear();
  };

  return { resetData };
};
