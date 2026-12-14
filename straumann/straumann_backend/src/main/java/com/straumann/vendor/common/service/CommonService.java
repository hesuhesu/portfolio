package com.straumann.vendor.common.service;


import com.straumann.common.exception.CommonExceptions;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.enums.Role;
import com.straumann.user.auth.service.VendorScopeService;
import com.straumann.vendor.common.dto.req.GetVendorDetailReq;
import com.straumann.vendor.common.dto.res.GetVendorDetailRes;
import com.straumann.vendor.common.dto.res.GetVendorListRes;
import com.straumann.vendor.common.mapper.CommonMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static com.straumann.common.exception.enums.ExceptionEnum.ACCESS_DENIED;

@Service
@RequiredArgsConstructor
@Slf4j
public class CommonService {
    private final CommonMapper commonMapper;
    private final VendorScopeService vendorScopeService;

    @Transactional(readOnly = true)
    public List<GetVendorListRes> getVendorList(LoginRes user) {
        return commonMapper.getVendorListResWithSales(vendorScopeService.getAccessibleManagerIds(user));
    }

    @Transactional(readOnly = true)
    public GetVendorDetailRes getVendorDetail(LoginRes user, GetVendorDetailReq req) {
        if(user.getRole().equals(Role.VENDOR.getRoleCode())) {
            req.setCode(user.getUid());
        }
        if (req.getCode() != null && !req.getCode().isBlank()
                && !vendorScopeService.canAccessVendor(user, req.getCode())) {
            log.warn("[getVendorDetail] 접근 권한 없음 - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        return commonMapper.selectVendorDetail(req);
    }
}
