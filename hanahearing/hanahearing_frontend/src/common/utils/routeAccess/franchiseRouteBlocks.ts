import { URL } from './envPolicy';
import {
  isNoticeBlockedAccount,
  isOrderOnlyFranchiseAccount,
} from './franchiseAccount';
import { pathMatchesPrefix } from './pathPrefix';

/**
 * 공지 차단·주문 전용 우선 규칙.
 * 해당되면 true/false로 즉시 결정, 아니면 null(메뉴·role 규칙으로 진행).
 */
export function tryFranchiseRestrictedAccess(
  pathname: string,
  franchiseIds: string | undefined,
  orderAndCustomerPrefixPair: readonly [string, string],
): boolean | null {
  // 공지 차단 / 주문 전용은 서로 독립이며, 둘 다 해당하면 AND로 겹친다.
  // - 공지: board/announcement prefix만 거부(비공지 경로는 이 조건만으로 허용 처리하지 않음).
  // - 주문 전용: order·customer prefix만 허용(그 외 경로 거부). 공지 여부와 무관.
  // 실제 보안은 BE(공지·API)에서 최종 보장; 여기서는 UX·라우트 일관성용.
  if (
    isNoticeBlockedAccount(franchiseIds) &&
    pathMatchesPrefix(pathname, `${URL}/board/announcement`)
  ) {
    return false;
  }

  if (isOrderOnlyFranchiseAccount(franchiseIds)) {
    return (
      pathMatchesPrefix(pathname, orderAndCustomerPrefixPair[0]) ||
      pathMatchesPrefix(pathname, orderAndCustomerPrefixPair[1])
    );
  }

  return null;
}
