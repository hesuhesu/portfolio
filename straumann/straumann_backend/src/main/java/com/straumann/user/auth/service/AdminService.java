package com.straumann.user.auth.service;

import com.straumann.common.exception.CommonExceptions;
import com.straumann.user.auth.dto.req.AdminChangePasswordReq;
import com.straumann.user.auth.dto.req.AdminVerifyReq;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.enums.Role;
import com.straumann.user.auth.mapper.AuthMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.straumann.common.exception.enums.ExceptionEnum.ACCESS_DENIED;
import static com.straumann.common.exception.enums.ExceptionEnum.AUTHENTICATION_FAILED;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminService {
    private static final String ADMIN_UID = "admin";

    private final AuthMapper authMapper;
    private final PasswordEncoder passwordEncoder;

    /** admin 계정 여부 + 비밀번호 일치 검증 */
    @Transactional(readOnly = true)
    public Boolean verify(AdminVerifyReq req) {
        validateAdminAccount(req.getId(), req.getPassword());
        return true;
    }

    /** admin 계정 비밀번호 변경 (uid=admin 고정) */
    @Transactional
    public Void changePassword(AdminChangePasswordReq req) {
        LoginRes admin = validateAdminAccount(ADMIN_UID, req.getCurrentPassword());
        authMapper.changePassword(admin.getUid(), passwordEncoder.encode(req.getNewPassword()));
        log.info("admin 계정 비밀번호 변경 완료 uid={}", admin.getUid());
        return null;
    }

    private LoginRes validateAdminAccount(String id, String password) {
        if (!ADMIN_UID.equals(id)) {
            log.warn("admin 검증 실패 - id가 admin이 아님 id={}", id);
            throw new CommonExceptions(ACCESS_DENIED);
        }

        LoginRes member = authMapper.signIn(ADMIN_UID)
                .orElseThrow(() -> {
                    log.warn("admin 검증 실패 - admin 계정 없음");
                    return new CommonExceptions(AUTHENTICATION_FAILED);
                });

        if (!Role.MANAGER.getRoleCode().equals(member.getRole())) {
            log.warn("admin 검증 실패 - role 불일치 uid={}, role={}", member.getUid(), member.getRole());
            throw new CommonExceptions(ACCESS_DENIED);
        }

        if (!passwordEncoder.matches(password, member.getPassword())) {
            log.warn("admin 검증 실패 - 비밀번호 불일치 uid={}", member.getUid());
            throw new CommonExceptions(AUTHENTICATION_FAILED);
        }

        return member;
    }
}
