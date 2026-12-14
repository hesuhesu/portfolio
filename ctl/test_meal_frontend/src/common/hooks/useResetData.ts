import { useQueryClient } from '@tanstack/react-query';
import { useSetAtom } from 'jotai';
import { jwtInfo } from '../state';

/** 로그아웃·로그인 진입 시 토큰·jwt·getMy 캐시 일괄 초기화 */
export const useResetData = () => {
  const qc = useQueryClient();
  const setJwt = useSetAtom(jwtInfo);

  const resetData = () => {
    localStorage.removeItem('test_meal_accessToken');
    setJwt(null);
    // qc.removeQueries({ queryKey: GET_MY_QUERY_KEY });
    qc.clear();
  };

  return { resetData };
};
