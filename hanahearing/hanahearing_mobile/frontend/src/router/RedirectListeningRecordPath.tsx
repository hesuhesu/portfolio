import { Navigate, useLocation } from 'react-router-dom';
import { toAppPath } from '@/common/utils/routePath';

/** `/listening-record` → `/home/listening-record` (하위 경로 포함) */
function RedirectListeningRecordPath() {
  const location = useLocation();
  const marker = '/listening-record';
  const markerIndex = location.pathname.indexOf(marker);
  const suffix =
    markerIndex >= 0
      ? location.pathname.slice(markerIndex + marker.length).replace(/^\//, '')
      : '';

  const target = suffix
    ? toAppPath(`home/listening-record/${suffix}`)
    : toAppPath('home/listening-record');

  return (
    <Navigate
      to={`${target}${location.search}${location.hash}`}
      replace
    />
  );
}

export default RedirectListeningRecordPath;
