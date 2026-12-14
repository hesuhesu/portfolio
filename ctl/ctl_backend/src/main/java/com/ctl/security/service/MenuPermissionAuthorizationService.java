package com.ctl.security.service;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.mapper.MenuPermissionMapper;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.ACCESS_DENIED;
import static com.ctl.common.exception.enums.ExceptionEnum.AUTHENTICATION_FAILED;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MenuPermissionAuthorizationService {

    private final MenuPermissionMapper menuPermissionMapper;

    public void authorize(RequireMenuPermission annotation) {
        Member member = resolveCurrentMember();
        authorize(member, annotation);
    }

    public void authorize(Member member, RequireMenuPermission annotation) {
        if (annotation == null) {
            return;
        }
        authorize(
                member,
                annotation.menuId(),
                annotation.permissions(),
                annotation.mode()
        );
    }

    public void authorize(
            Member member,
            MenuId menuId,
            MenuPermissionBit[] permissions,
            RequireMenuPermission.MatchMode mode
    ) {
        Member authenticated = requireMember(member);
        int roleValue = findMenuRoleValue(authenticated.getId(), menuId);
        if (!isGranted(roleValue, permissions, mode)) {
            throw new CommonExceptions(ACCESS_DENIED);
        }
    }

    public boolean hasPermission(
            Member member,
            MenuId menuId,
            MenuPermissionBit[] permissions,
            RequireMenuPermission.MatchMode mode
    ) {
        if (member == null || member.getId() == null) {
            return false;
        }
        int roleValue = findMenuRoleValue(member.getId(), menuId);
        return isGranted(roleValue, permissions, mode);
    }

    public Member resolveCurrentMember() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new CommonExceptions(AUTHENTICATION_FAILED);
        }
        Object principal = authentication.getPrincipal();
        if (!(principal instanceof Member member)) {
            throw new CommonExceptions(AUTHENTICATION_FAILED);
        }
        return requireMember(member);
    }

    private Member requireMember(Member member) {
        if (member == null || member.getId() == null) {
            throw new CommonExceptions(AUTHENTICATION_FAILED);
        }
        return member;
    }

    private int findMenuRoleValue(Long memberId, MenuId menuId) {
        Integer role = menuPermissionMapper.findRoleByMemberIdAndMenuId(memberId, menuId.getId());
        return role != null ? role : 0;
    }

    private boolean isGranted(
            int roleValue,
            MenuPermissionBit[] permissions,
            RequireMenuPermission.MatchMode mode
    ) {
        if (permissions == null || permissions.length == 0) {
            return true;
        }
        return mode == RequireMenuPermission.MatchMode.ANY
                ? MenuPermissionBit.hasAny(roleValue, permissions)
                : MenuPermissionBit.hasAll(roleValue, permissions);
    }
}
