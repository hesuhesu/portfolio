package com.straumann.user.auth.service;

import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.enums.Role;
import com.straumann.user.auth.mapper.AuthMapper;
import com.straumann.user.auth.mapper.SalesTeamMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Objects;

/**
 * 역할별 거래처 조회 스코프.
 * getAccessibleManagerIds: null = 전체, 그 외 = vendor.manager_id IN (...)
 */
@Service
@RequiredArgsConstructor
public class VendorScopeService {
    private final AuthMapper authMapper;
    private final SalesTeamMapper salesTeamMapper;

    public List<String> getAccessibleManagerIds(LoginRes user) {
        String role = user.getRole();
        if (Objects.equals(role, Role.MANAGER.getRoleCode())
                || Objects.equals(role, Role.CE.getRoleCode())) {
            return null;
        }
        if (Objects.equals(role, Role.SALES_USER.getRoleCode())) {
            return List.of(user.getUid());
        }
        if (Objects.equals(role, Role.RSM.getRoleCode())) {
            List<String> members = salesTeamMapper.selectMemberSgrpsByLeader(user.getUid());
            // 팀장 본인이 담당하는 거래처도 포함
            List<String> result = new java.util.ArrayList<>();
            result.add(user.getUid());
            if (members != null) {
                result.addAll(members);
            }
            return result;
        }
        return Collections.emptyList();
    }

    public boolean canAccessVendor(LoginRes user, String vendorCode) {
        if (vendorCode == null || vendorCode.isBlank()) {
            return true;
        }
        String role = user.getRole();
        if (Objects.equals(role, Role.MANAGER.getRoleCode())
                || Objects.equals(role, Role.CE.getRoleCode())) {
            return true;
        }
        if (Objects.equals(role, Role.VENDOR.getRoleCode())) {
            return Objects.equals(user.getUid(), vendorCode);
        }
        if (Objects.equals(role, Role.SALES_USER.getRoleCode())) {
            return Boolean.TRUE.equals(authMapper.isManageTheVendor(user.getUid(), vendorCode));
        }
        if (Objects.equals(role, Role.RSM.getRoleCode())) {
            return Boolean.TRUE.equals(salesTeamMapper.isTeamVendorAccessible(user.getUid(), vendorCode));
        }
        return false;
    }
}
