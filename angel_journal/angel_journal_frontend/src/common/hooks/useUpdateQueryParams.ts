import { useLocation, useNavigate } from 'react-router-dom';
import { useCallback } from 'react';

export const useUpdateQueryParam = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const updateQuery = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(location.search);

      if (value === null || value === '') {
        params.delete(key); // 값이 없으면 삭제
      } else {
        params.set(key, value); // 값이 있으면 설정
      }

      // 현재 경로 + 업데이트된 query string
      navigate(`${location.pathname}?${params.toString()}`, { replace: true });
    },
    [location, navigate],
  );

  return updateQuery;
};
