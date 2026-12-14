package com.ctl.approval.support;

import java.util.Set;

/** 팀장/본부장 결재자 승인 요청 감사 로그 대상 직책 */
public final class CriticalApproverPositions {

    public static final Set<String> NAMES = Set.of("팀장", "본부장");

    private CriticalApproverPositions() {
    }

    public static boolean isCritical(String positionName) {
        return positionName != null && NAMES.contains(positionName.trim());
    }
}
