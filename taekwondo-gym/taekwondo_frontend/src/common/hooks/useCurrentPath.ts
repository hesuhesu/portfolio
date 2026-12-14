import { useLocation } from 'react-router-dom';

/** 현재 URL path 추출 */
const useCurrentPath = () => {
  const location = useLocation();
  return location.pathname;
};

export default useCurrentPath;
