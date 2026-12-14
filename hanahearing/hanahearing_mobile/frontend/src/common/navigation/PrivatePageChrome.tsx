import PrivateHomeTopBar from '@/page/home/features/PrivateHomeTopBar';
import { toAppPath } from '@/common/utils/routePath';
import PageBackNav from './PageBackNav';
import PageBreadcrumb, { type BreadcrumbItem } from './PageBreadcrumb';

type PrivatePageChromeProps = {
  breadcrumb?: BreadcrumbItem[];
  breadcrumbClassName?: string;
  /** true면 상단 좌측에 뒤로가기(기본: breadcrumb 상위 경로) */
  showBack?: boolean;
  backTo?: string;
  backLabel?: string;
  /** false면 PrivateHomeTopBar 숨김 */
  showTopBar?: boolean;
};

/** 로그인 후 공통 헤더 — top bar + breadcrumb + 선택적 뒤로가기 */
function PrivatePageChrome({
  breadcrumb = [],
  breadcrumbClassName = 'mb-16px',
  showBack = false,
  backTo,
  backLabel,
  showTopBar = true,
}: PrivatePageChromeProps) {
  const parentPath =
    backTo ??
    (breadcrumb.length >= 2
      ? breadcrumb[breadcrumb.length - 2]?.to
      : breadcrumb[0]?.to);

  // depth 3+ — 나가기는 직전 화면(history) 우선
  const useHistoryBack = breadcrumb.length >= 3;
  const backNavTo = useHistoryBack ? undefined : parentPath;
  const backNavFallback = parentPath ?? toAppPath('home');

  if (showBack) {
    return (
      <>
        <section className="top_sec pt-16px pb-8px flex_row_between_center">
          <PageBackNav
            to={backNavTo}
            label={backLabel}
            fallbackTo={backNavFallback}
          />
          {showTopBar ? <PrivateHomeTopBar variant="subpage" /> : <span />}
        </section>
        {breadcrumb.length > 0 ? (
          <PageBreadcrumb items={breadcrumb} className={breadcrumbClassName} />
        ) : null}
      </>
    );
  }

  return (
    <>
      {showTopBar ? <PrivateHomeTopBar /> : null}
      {breadcrumb.length > 0 ? (
        <PageBreadcrumb items={breadcrumb} className={breadcrumbClassName} />
      ) : null}
    </>
  );
}

export default PrivatePageChrome;
