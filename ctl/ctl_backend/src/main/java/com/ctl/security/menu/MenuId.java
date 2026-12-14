package com.ctl.security.menu;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * menu.id — 프론트 {@code MENU_ID}·DB menu 테이블과 동일.
 */
@Getter
@RequiredArgsConstructor
public enum MenuId {

    DASHBOARD(1L, "대시보드"),
    DAILY_REPORT(2L, "데일리 리포트"),
    SHIPPING(3L, "선적서류 관리"),
    SIGNIFICANT(4L, "특이사항 관리"),
    WORK_PROCESS_STATUS(5L, "업무 진행 현황"),
    APPROVAL(6L, "승인 처리"),
    USER_MANAGEMENT(7L, "사용자 관리"),
    BUSINESS_MANAGEMENT(8L, "업체 관리"),
    RULE_MANAGEMENT(9L, "Rule 관리");

    private final long id;
    private final String menuName;
}
