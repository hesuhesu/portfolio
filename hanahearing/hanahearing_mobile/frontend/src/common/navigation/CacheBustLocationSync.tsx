import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CACHE_BUSTER_PARAM } from '@/common/utils/cacheBuster';

/** 라우트 진입 시 URL에 `_t`가 없으면 replace로 timestamp를 붙여 WebView·브라우저 캐시를 우회 */
function CacheBustLocationSync() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.has(CACHE_BUSTER_PARAM)) {
      return;
    }

    params.set(CACHE_BUSTER_PARAM, String(Date.now()));
    navigate(
      {
        pathname: location.pathname,
        search: params.toString(),
        hash: location.hash,
      },
      { replace: true, state: location.state },
    );
  }, [location.pathname, location.search, location.hash, location.state, navigate]);

  return null;
}

export default CacheBustLocationSync;
