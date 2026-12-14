package com.ctl.security.annotation;

import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Inherited;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * 메뉴별 비트 권한 검사.
 * <p>{@link MenuPermissionBit} — VIEW(1), EDIT(2), DELETE(4)
 * <p>클래스·메서드에 선언 가능하며, 메서드 선언이 우선한다.
 * <p>실제 검사는 {@link com.ctl.security.aspect.MenuPermissionAspect}에서 수행한다.
 *
 * <pre>{@code
 * @RequireMenuPermission(menuId = MenuId.DASHBOARD, permissions = MenuPermissionBit.VIEW)
 * @GetMapping("/summary")
 * public ResponseEntity<...> getSummary() { ... }
 *
 * @RequireMenuPermission(menuId = MenuId.DAILY_REPORT, permissions = {MenuPermissionBit.VIEW, MenuPermissionBit.EDIT})
 * @PostMapping
 * public ResponseEntity<...> create() { ... }
 * }</pre>
 */
@Target({ElementType.METHOD, ElementType.TYPE})
@Retention(RetentionPolicy.RUNTIME)
@Documented
@Inherited
public @interface RequireMenuPermission {

    /**
     * 검사 대상 메뉴.
     */
    MenuId menuId();

    /**
     * 필요 권한 비트. 기본값은 조회(VIEW).
     */
    MenuPermissionBit[] permissions() default {MenuPermissionBit.VIEW};

    /**
     * {@link #permissions()} 판정 방식.
     * <ul>
     *   <li>ALL — 지정한 비트를 모두 보유해야 함</li>
     *   <li>ANY — 지정한 비트 중 하나라도 보유하면 됨</li>
     * </ul>
     */
    MatchMode mode() default MatchMode.ALL;

    enum MatchMode {
        ALL,
        ANY
    }
}
