import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  MenuItemChildren,
  menuItems,
  menuItems2,
  menuItems4,
} from '../utils/menuList';
import { franchiseCodeAtom, jwtInfo } from '../state';
import { useAtomValue } from 'jotai';
import {
  isNewStatisticsBlockedByUserId,
  isNoticeBlockedAccount,
  isOrderOnlyFranchiseAccount,
  pathMatchesPrefix,
} from '../utils/routeAccess';
import { adjustRevenueLabelForStaff } from '../utils/revenueLabel';

export const Menu = () => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseCode = useAtomValue(franchiseCodeAtom);
  const location = useLocation();
  const navigate = useNavigate();

  const baseMenuToRender =
    jwt?.role === '1'
      ? menuItems
      : jwt?.role === '2' || jwt?.role === '3'
        ? menuItems2
        : jwt?.role === '4'
          ? menuItems4
          : [];

  // requiredFranchiseCodes가 지정된 메뉴/자식은 현재 franchiseCode가 화이트리스트에 없으면 숨김.
  const filterByFranchiseCode = (item: {
    requiredFranchiseCodes?: string[];
  }): boolean =>
    !item.requiredFranchiseCodes ||
    (franchiseCode !== '' &&
      item.requiredFranchiseCodes.includes(franchiseCode));

  // NOTE: 사이드바 메뉴 가리기는 baseMenuToRender에 사용되는 menuItems에 excludeRoles 세팅
  const menuToRender = baseMenuToRender
    .filter(
      (item) =>
        (!item.excludeRoles ||
          (jwt?.role && !item.excludeRoles.includes(jwt?.role))) &&
        filterByFranchiseCode(item),
    )
    .map((item) => ({
      ...item,
      children: item.children?.filter((ch) => filterByFranchiseCode(ch)),
    }));

  // 차단 가맹(REACT_APP_NOTICE_BLOCKED_FRANCHISE_IDS ∩ jwt.franchiseIds): 공지사항 서브메뉴만 제거
  const isBlockedNoticeAccount = isNoticeBlockedAccount(jwt?.franchiseIds);
  const urlBase = process.env.REACT_APP_URL_PATH ?? '';
  const noticeMainPath = `${urlBase}/board/announcement/main`;

  /** 공지 자식 제거 + 부모 '게시판' 클릭 시 공지로 가지 않도록 path를 남은 첫 자식으로 돌림 */
  const menuWithNoticeHidden = isBlockedNoticeAccount
    ? menuToRender.map((item) => {
        if (!item.children?.length) return item;
        const nextChildren = item.children.filter(
          (ch: MenuItemChildren) => ch.path !== noticeMainPath,
        );
        if (nextChildren.length === item.children.length) return item;
        const next = { ...item, children: nextChildren };
        if (item.path === noticeMainPath && nextChildren.length > 0) {
          next.path = nextChildren[0].path;
        }
        return next;
      })
    : menuToRender;

  // 신규 통계: env 화이트리스트가 있으면 RoleBasedRouteGuard와 동일 조건으로 서브메뉴·activeUrls 제거
  const newStatisticsPathProbe = `${urlBase}/statistics/new-statistics/tab1`;
  const hideNewStatisticsMenu = isNewStatisticsBlockedByUserId(
    newStatisticsPathProbe,
    jwt?.userId,
  );
  const newStatisticsPrefix = `${urlBase}/statistics/new-statistics`;
  const menuWithNewStatisticsHidden = hideNewStatisticsMenu
    ? menuWithNoticeHidden.map((item) => {
        let changed = false;
        let nextChildren = item.children;
        if (item.children?.length) {
          const filteredChildren = item.children.filter(
            (ch: MenuItemChildren) =>
              !pathMatchesPrefix(ch.path, newStatisticsPrefix),
          );
          if (filteredChildren.length !== item.children.length) {
            nextChildren = filteredChildren;
            changed = true;
          }
        }
        let nextActiveUrls = item.activeUrls;
        if (item.activeUrls?.length) {
          const filteredActive = item.activeUrls.filter(
            (u) => !pathMatchesPrefix(u, newStatisticsPrefix),
          );
          if (filteredActive.length !== item.activeUrls.length) {
            nextActiveUrls = filteredActive;
            changed = true;
          }
        }
        if (!changed) return item;
        return { ...item, children: nextChildren, activeUrls: nextActiveUrls };
      })
    : menuWithNoticeHidden;

  // 주문 전용 가맹: 라우트 가드와 같이 최상위 메뉴 중 /order·/customer 계열만 노출
  const orderMenuPrefix = `${urlBase}/order`;
  const customerMenuPrefix = `${urlBase}/customer`;
  const menuForDisplay = isOrderOnlyFranchiseAccount(jwt?.franchiseIds)
    ? menuWithNewStatisticsHidden.filter(
        (item) =>
          pathMatchesPrefix(item.path, orderMenuPrefix) ||
          pathMatchesPrefix(item.path, customerMenuPrefix),
      )
    : menuWithNewStatisticsHidden;

  const revenueMenuPath = `${urlBase}/revenues/sales_revenue/tab1`;
  const revenueManagementPath = `${urlBase}/revenues/management`;

  const roleAdjustedMenuForDisplay =
    jwt?.role === '3'
      ? menuForDisplay.map((item) => {
          if (item.path !== revenueMenuPath || !item.children?.length) {
            return item;
          }
          return {
            ...item,
            children: item.children.filter(
              (child: MenuItemChildren) => child.path !== revenueManagementPath,
            ),
          };
        })
      : menuForDisplay;

  const handleClick = (targetPath: string) => {
    if (location.pathname === targetPath) {
      // 같은 path면 현재 쿼리스트링 유지
      navigate(`${targetPath}${location.search}`);
    } else {
      // 다른 path면 쿼리스트링 없이 이동
      navigate(targetPath);
    }
  };

  return (
    <div className="nav-list">
      <ul>
        {roleAdjustedMenuForDisplay.map(
          ({ path, label, className, children, activeUrls }) => {
            const displayLabel =
              adjustRevenueLabelForStaff({
                text: label,
                role: jwt?.role,
                pathname: path,
              }) ?? '';
            // const isParentActive =
            //   location.pathname === path ||
            //   (children &&
            //     children.some((child) => location.pathname === child.path)) ||
            //   activeUrls?.includes(location.pathname);
            const isParentActive =
              location.pathname === path ||
              (activeUrls &&
                activeUrls.some((url) => location.pathname.startsWith(url))) ||
              (children &&
                children.some(
                  (child) =>
                    location.pathname === child.path ||
                    child.containUrl?.some((url) =>
                      location.pathname.startsWith(url),
                    ),
                ));

            return (
              <li key={path} className={isParentActive ? 'active' : ''}>
                <Link
                  to={''}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(path);
                  }}
                >
                  <div
                    className={`menu ${className}`}
                    style={{ cursor: 'pointer' }}
                  >
                    {displayLabel}
                  </div>
                </Link>

                {/* 하위 메뉴 렌더링 */}
                {children && (
                  <ul className="submenu">
                    {children.map((child: MenuItemChildren) => (
                      <li
                        key={child.path}
                        className={
                          location.pathname === child.path ||
                          child.containUrl?.some((url) =>
                            location.pathname.startsWith(url),
                          )
                            ? 'active'
                            : ''
                        }
                      >
                        <Link
                          to={''}
                          onClick={(e) => {
                            e.preventDefault();
                            handleClick(child.path);
                          }}
                        >
                          <div
                            className="menu-sub"
                            style={{ cursor: 'pointer' }}
                          >
                            {adjustRevenueLabelForStaff({
                              text: child.label,
                              role: jwt?.role,
                              pathname: child.path,
                            }) ?? ''}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          },
        )}
      </ul>
    </div>
  );
};
