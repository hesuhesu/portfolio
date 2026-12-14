package com.material.common.permission;

import com.material.member.enums.Level;

/**
 * role과 DB 저장값으로 실제 적용 권한(effective permission)을 계산한다.
 * Lv3 이하(1~3)는 항상 전부 허용, Lv4/Lv5만 DB can_view_price 값을 따른다.
 */
public final class SitePermissionUtil {

    private SitePermissionUtil() {
    }

    /** role 변경 시 DB에 저장할 기본 can_view_price 값 */
    public static SitePermissionsRes storedDefaultsForRole(String role) {
        if (Level.LEVEL5.getLevel().equals(role)) {
            return SitePermissionsRes.allFalse();
        }
        return SitePermissionsRes.allTrue();
    }

    /** API·mypage에 내려줄 실제 적용 권한 */
    public static SitePermissionsRes resolveEffective(String role, Boolean canViewPrice) {
        if (role == null) {
            return SitePermissionsRes.allFalse();
        }
        int roleLevel;
        try {
            roleLevel = Integer.parseInt(role);
        } catch (NumberFormatException e) {
            return SitePermissionsRes.allFalse();
        }
        if (roleLevel <= Integer.parseInt(Level.LEVEL3.getLevel())) {
            return SitePermissionsRes.allTrue();
        }
        return SitePermissionsRes.builder()
                .viewPrice(Boolean.TRUE.equals(canViewPrice))
                .build();
    }

    /**
     * 멤버 수정 요청에서 저장할 can_view_price.
     * Lv4/Lv5는 요청값(화면에서 선택한 공개/비공개)을 우선하고, 없으면 역할 기본값.
     * role 변경 여부와 무관하게 요청값을 반영해야 LV 변경+단가노출을 한 번에 저장할 수 있다.
     */
    public static SitePermissionsRes resolveStoredForUpdate(String newRole, String oldRole, Boolean reqViewPrice) {
        if (Level.LEVEL4.getLevel().equals(newRole) || Level.LEVEL5.getLevel().equals(newRole)) {
            SitePermissionsRes defaults = storedDefaultsForRole(newRole);
            return SitePermissionsRes.builder()
                    .viewPrice(reqViewPrice != null ? reqViewPrice : defaults.isViewPrice())
                    .build();
        }
        return storedDefaultsForRole(newRole);
    }
}
