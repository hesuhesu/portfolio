import PrivatePageChrome from '@/common/navigation/PrivatePageChrome';
import { listeningRecordBreadcrumb } from '@/common/navigation/breadcrumbPresets';

/** 로그인 후 청취 기록 하위 페이지 공통 chrome */
export function LoggedInListeningRecordChrome({
  current,
}: {
  current: string;
}) {
  return (
    <PrivatePageChrome breadcrumb={listeningRecordBreadcrumb(current)} />
  );
}
