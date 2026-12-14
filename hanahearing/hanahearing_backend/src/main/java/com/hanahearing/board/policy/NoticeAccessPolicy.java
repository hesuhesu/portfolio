package com.hanahearing.board.policy;

import com.hanahearing.domain.User;
import java.util.Collections;
import java.util.Set;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class NoticeAccessPolicy {

	private final Set<Integer> blockedFranchiseIds;

	public NoticeAccessPolicy(@Value("${app.notice.blocked-franchise-ids:}") String blockedFranchiseIdsCsv) {
		if (blockedFranchiseIdsCsv == null || blockedFranchiseIdsCsv.trim().isEmpty()) {
			this.blockedFranchiseIds = Collections.emptySet();
			return;
		}

		this.blockedFranchiseIds = Set.of(
				java.util.Arrays.stream(blockedFranchiseIdsCsv.split(","))
						.map(String::trim)
						.filter(s -> !s.isEmpty())
						.map(Integer::parseInt)
						.toArray(Integer[]::new)
		);
	}

	public boolean isBlocked(User user) {
		if (user == null || blockedFranchiseIds.isEmpty()) {
			return false;
		}
		if (user.getFranchiseIds() == null || user.getFranchiseIds().isEmpty()) {
			return false;
		}

		// JWT franchiseIds와 config blocked-franchise-ids가 하나라도 교집합이면 차단
		return user.getFranchiseIds().stream().anyMatch(blockedFranchiseIds::contains);
	}
}

