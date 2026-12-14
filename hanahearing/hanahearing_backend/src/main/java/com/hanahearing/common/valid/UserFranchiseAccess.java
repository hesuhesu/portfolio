package com.hanahearing.common.valid;

import com.hanahearing.domain.User;
import java.util.List;
import java.util.Objects;

/** JWT franchiseIds·본부 role 기준 가맹점 접근 판정 — AuthValidator·서비스·static guard 공통 */
public final class UserFranchiseAccess {

	/** JWT에 포함 시 모든 가맹점 조회·쓰기에 접근 가능한 sentinel ID */
	public static final int HQ_FRANCHISE_ID = 9999;

	private UserFranchiseAccess() {
	}

	public static boolean isHqRole(User user) {
		return user != null && "1".equals(user.getRole());
	}

	/** role 본부 또는 franchiseIds에 9999 포함(전 가맹점 스코프) */
	public static boolean hasGlobalFranchiseScope(User user) {
		if (user == null) {
			return false;
		}
		if (isHqRole(user)) {
			return true;
		}
		List<Integer> ids = user.getFranchiseIds();
		return ids != null && ids.contains(HQ_FRANCHISE_ID);
	}

	/**
	 * 사용자가 특정 가맹점에 접근 가능한지 판정.
	 * 본부 role, JWT에 해당 franchiseId, JWT에 9999 중 하나면 true.
	 */
	public static boolean canAccessFranchise(User user, Integer franchiseId) {
		if (user == null || franchiseId == null) {
			return false;
		}
		if (isHqRole(user)) {
			return true;
		}
		return canAccessFranchise(user.getFranchiseIds(), franchiseId);
	}

	public static boolean canAccessFranchise(User user, Long franchiseId) {
		if (franchiseId == null) {
			return false;
		}
		return canAccessFranchise(user, franchiseId.intValue());
	}

	/** User 없이 franchiseIds 목록만 있는 static handler용(role 미검사). */
	public static boolean canAccessFranchise(List<Integer> franchiseIds, Integer franchiseId) {
		if (franchiseId == null || franchiseIds == null || franchiseIds.isEmpty()) {
			return false;
		}
		return franchiseIds.contains(franchiseId) || franchiseIds.contains(HQ_FRANCHISE_ID);
	}

	/** 필터 API의 "전체" sentinel(-1, 0, 9999 등) */
	public static boolean isAllFranchiseFilter(Integer franchiseId) {
		return franchiseId == null || franchiseId <= 0 || Objects.equals(franchiseId, HQ_FRANCHISE_ID);
	}

	/** IN 절·목록 조회에 쓸 실제 가맹점 ID인지(9999·0 제외) */
	public static boolean isConcreteFranchiseId(Integer franchiseId) {
		return franchiseId != null && franchiseId > 0 && !Objects.equals(franchiseId, HQ_FRANCHISE_ID);
	}
}
