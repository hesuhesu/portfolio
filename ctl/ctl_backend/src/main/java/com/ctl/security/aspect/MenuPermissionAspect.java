package com.ctl.security.aspect;

import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.service.MenuPermissionAuthorizationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

/**
 * {@link RequireMenuPermission} 선언 시 menu_role_list 비트 권한을 검사한다.
 * <p>{@link org.springframework.security.access.prepost.PreAuthorize} 와 병행 가능하며, 둘 다 통과해야 한다.
 */
@Slf4j
@Aspect
@Component
@Order(100)
@RequiredArgsConstructor
public class MenuPermissionAspect {

    private final MenuPermissionAuthorizationService menuPermissionAuthorizationService;

    @Before("@annotation(requireMenuPermission)")
    public void checkMethodPermission(RequireMenuPermission requireMenuPermission) {
        menuPermissionAuthorizationService.authorize(requireMenuPermission);
    }

    @Before("@within(requireMenuPermission) && !@annotation(com.ctl.security.annotation.RequireMenuPermission)")
    public void checkClassPermission(RequireMenuPermission requireMenuPermission) {
        menuPermissionAuthorizationService.authorize(requireMenuPermission);
    }
}
