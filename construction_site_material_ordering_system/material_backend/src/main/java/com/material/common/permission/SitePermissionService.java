package com.material.common.permission;

import com.material.company.mapper.CompanyMapper;
import com.material.material.dto.res.GetMaterialRequestDetailRes;
import com.material.material.dto.res.GetMaterialRequestRes;
import com.material.material.dto.res.GetMaterialRequestTotalPriceRes;
import com.material.material.dto.res.SearchMaterialDataRes;
import com.material.material.mapper.MaterialRequestMapper;
import com.material.member.dto.MemberExposurePermissionsDto;
import com.material.member.mapper.MemberMapper;
import com.material.purchase.dto.res.GetOrderedMaterialTotalPriceRes;
import com.material.purchase.dto.res.GetPurchaseRequestDataRes;
import com.material.purchase.dto.res.GetPurchaseRequestDetailRes;
import com.material.purchase.mapper.PurchaseMapper;
import com.material.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SitePermissionService {

    public static final String NO_PERMISSION = "비공개";

    private final MemberMapper memberMapper;
    private final CompanyMapper companyMapper;
    private final MaterialRequestMapper materialRequestMapper;
    private final PurchaseMapper purchaseMapper;

    public SitePermissionsRes getEffectivePermissions(LoginRes user, Long siteId) {
        if (user == null || siteId == null) {
            return SitePermissionsRes.allFalse();
        }
        if ("Y".equals(user.getAdminYn())) {
            return SitePermissionsRes.allTrue();
        }
        if (companyMapper.getMyCompany(user.getUid()) != null) {
            return SitePermissionsRes.allTrue();
        }
        String role = memberMapper.getMemberRoleInThisSite(user.getUid(), siteId);
        if (role == null) {
            return SitePermissionsRes.allFalse();
        }
        MemberExposurePermissionsDto stored = memberMapper.getMemberStoredPermissions(user.getUid(), siteId);
        return SitePermissionUtil.resolveEffective(
                role,
                stored != null ? stored.getCanViewPrice() : null
        );
    }

    public void maskMaterialRequestListItem(GetMaterialRequestRes item, LoginRes user) {
        if (item == null || item.getSiteId() == null) {
            return;
        }
        if (!getEffectivePermissions(user, item.getSiteId()).isViewPrice()) {
            item.setUnitPrice(NO_PERMISSION);
            item.setPrice(NO_PERMISSION);
        }
    }

    public void maskPurchaseListItem(GetPurchaseRequestDataRes item, LoginRes user) {
        if (item == null || item.getSiteId() == null) {
            return;
        }
        if (!getEffectivePermissions(user, item.getSiteId()).isViewPrice()) {
            item.setUnitPrice(NO_PERMISSION);
            item.setAmount(NO_PERMISSION);
        }
    }

    public void maskMaterialRequestDetail(GetMaterialRequestDetailRes res, LoginRes user, Long materialRequestId) {
        if (res == null || materialRequestId == null) {
            return;
        }
        Long siteId = materialRequestMapper.getMaterialSiteId(materialRequestId);
        if (siteId == null) {
            return;
        }
        if (!getEffectivePermissions(user, siteId).isViewPrice()) {
            res.setPrice(NO_PERMISSION);
        }
    }

    public void maskPurchaseDetail(GetPurchaseRequestDetailRes res, LoginRes user, Long purchaseRequestId) {
        if (res == null || purchaseRequestId == null) {
            return;
        }
        Long siteId = purchaseMapper.getMaterialSiteId(purchaseRequestId);
        if (siteId == null) {
            return;
        }
        if (!getEffectivePermissions(user, siteId).isViewPrice()) {
            res.setAmount(NO_PERMISSION);
        }
    }

    public void maskSearchMaterialData(SearchMaterialDataRes item, LoginRes user, Long siteId) {
        if (item == null || siteId == null) {
            return;
        }
        if (!getEffectivePermissions(user, siteId).isViewPrice()) {
            item.setUnitPrice(NO_PERMISSION);
        }
    }

    public void maskMaterialRequestTotalPrice(GetMaterialRequestTotalPriceRes res, LoginRes user, List<Long> siteIds) {
        if (res == null || siteIds == null) {
            return;
        }
        if (siteIds.stream().anyMatch(siteId -> !getEffectivePermissions(user, siteId).isViewPrice())) {
            res.setTotalPrice(null);
        }
    }

    public void maskPurchaseTotalPrice(GetOrderedMaterialTotalPriceRes res, LoginRes user, List<Long> siteIds) {
        if (res == null || siteIds == null) {
            return;
        }
        if (siteIds.stream().anyMatch(siteId -> !getEffectivePermissions(user, siteId).isViewPrice())) {
            res.setTotalPrice(null);
        }
    }
}
