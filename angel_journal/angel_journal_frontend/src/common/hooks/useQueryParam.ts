import { useLocation } from 'react-router-dom';
import { useMemo } from 'react';

export const useQueryParam = (key: string): string | null => {
  const location = useLocation();

  // query string 파싱
  const value = useMemo(() => {
    const params = new URLSearchParams(location.search);

    if (key === 'diaryOid') {
      return params.get(key) || '';
    }
    return params.get(key);
  }, [location.search, key]);

  return value;
};
