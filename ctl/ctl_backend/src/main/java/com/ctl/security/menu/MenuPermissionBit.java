package com.ctl.security.menu;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * menu_role_list.role 비트 플래그.
 * <p>1: 조회, 2: 쓰기/수정, 4: 삭제 (리눅스 권한 방식)
 */
@Getter
@RequiredArgsConstructor
public enum MenuPermissionBit {

    VIEW(1),
    EDIT(2),
    DELETE(4);

    private final int bit;

    public boolean isGranted(int roleValue) {
        return (roleValue & bit) != 0;
    }

    /**
     * 요구 비트를 모두 보유하는지 검사한다.
     */
    public static boolean hasAll(int roleValue, MenuPermissionBit... required) {
        if (required == null || required.length == 0) {
            return true;
        }
        int mask = toMask(required);
        return (roleValue & mask) == mask;
    }

    /**
     * 요구 비트 중 하나라도 보유하는지 검사한다.
     */
    public static boolean hasAny(int roleValue, MenuPermissionBit... required) {
        if (required == null || required.length == 0) {
            return false;
        }
        for (MenuPermissionBit permission : required) {
            if (permission.isGranted(roleValue)) {
                return true;
            }
        }
        return false;
    }

    public static int toMask(MenuPermissionBit... permissions) {
        int mask = 0;
        for (MenuPermissionBit permission : permissions) {
            mask |= permission.bit;
        }
        return mask;
    }
}
