package com.material.common.auth;

import com.material.company.mapper.CompanyMapper;
import com.material.material.dto.req.RequestMaterialListReq;
import com.material.material.mapper.MaterialMapper;
import com.material.material.mapper.MaterialRequestMapper;
import com.material.member.enums.Level;
import com.material.member.mapper.MemberMapper;
import com.material.purchase.dto.req.PurchaseRequestListReq;
import com.material.purchase.mapper.PurchaseMapper;
import com.material.site.mapper.SiteMapper;
import com.material.team.mapper.TeamMapper;
import com.material.user.auth.dto.res.LoginRes;
import com.material.vendor.mapper.VendorMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import java.util.List;

@Component("authz")
@RequiredArgsConstructor
public class AuthorizationChecker {
    private final MemberMapper memberMapper;
    private final CompanyMapper companyMapper;
    private final SiteMapper siteMapper;
    private final MaterialMapper materialMapper;
    private final MaterialRequestMapper materialRequestMapper;
    private final PurchaseMapper purchaseMapper;
    private final VendorMapper vendorMapper;
    private final TeamMapper teamMapper;

    public boolean lv1User(LoginRes user) {
        try {
            System.out.println("=== lv1User 체크 ===");
            System.out.println("user: " + user);
            System.out.println("adminYn: " + (user != null ? user.getAdminYn() : "user is null"));
            
            if (user == null || user.getAdminYn() == null) {
                System.out.println("lv1User 결과: false (user 또는 adminYn이 null)");
                return false;
            }
            
            boolean result = user.getAdminYn().equals("Y");
            System.out.println("lv1User 결과: " + result);
            return result;
        } catch (Exception e) {
            System.out.println("lv1User 예외 발생: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }

    public boolean lv2User(LoginRes user) {
        return companyMapper.getMyCompany(user.getUid()) != null;
    }

    public boolean lv2UserHasTheCompany(LoginRes user, Long companyId) {
        try {
            System.out.println("=== lv2UserHasTheCompany 체크 ===");
            System.out.println("user: " + user);
            System.out.println("uid: " + (user != null ? user.getUid() : "user is null"));
            System.out.println("companyId: " + companyId);
            
            if (user == null || user.getUid() == null) {
                System.out.println("lv2UserHasTheCompany 결과: false (user 또는 uid가 null)");
                return false;
            }
            
            Long myCompanyId = companyMapper.getMyCompany(user.getUid());
            System.out.println("내 회사 ID: " + myCompanyId);
            
            if(myCompanyId == null) {
                System.out.println("lv2UserHasTheCompany 결과: false (회사 소유하지 않음)");
                return false;
            }
            
            boolean result = myCompanyId.equals(companyId);
            System.out.println("lv2UserHasTheCompany 결과: " + result + " (내 회사: " + myCompanyId + ", 요청 회사: " + companyId + ")");
            return result;
        } catch (Exception e) {
            System.out.println("lv2UserHasTheCompany 예외 발생: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }

    public boolean lv3User(LoginRes user) {
        return siteMapper.isExistInAccountSite(null, user.getUid(), Level.LEVEL3.getLevel());
    }

    public boolean lv4UserInThisSite(Authentication authentication, Long siteId) {
        LoginRes user = (LoginRes) authentication.getPrincipal();
        return memberMapper.getMemberRoleInThisSite(user.getUid(), siteId).equals(Level.LEVEL4.getLevel());
    }

    /**
     * 유저가 해당 현장들에 속해있는지(lv5 까지)
     * @param user
     * @param siteIds
     * @return 인자로 주어진 모든 현장 리스트(siteIds)에 속해있으면 true 하나라도 속해있지 않으면 false를 반환
     */
    public boolean lv2ToLv5UserThisSites(LoginRes user, List<Long> siteIds) {
        return memberMapper.existMemberInThisSites(user.getUid(), siteIds, siteIds.size(), Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL5.getLevel()));
    }

    /**
     * 유저가 해당 현장에 속해있는지(lv5 까지)
     * @param user
     * @param siteId
     * @return 유저가 현장에 속해있으면 true 아니면 false를 반환
     */
    public boolean lv2ToLv5UserInThisSite(LoginRes user, Long siteId) {
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL5.getLevel()));
    }

    /**
     * 유저가 해당 현장에 속해있는지(lv4 까지)
     */
    public boolean lv2ToLv4UserInThisSite(LoginRes user, Long siteId) {
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL4.getLevel()));
    }

    /**
     * 유저가 해당 현장에 속해있는지(lv4까지, 여러 현장)
     */
    public boolean lv2ToLv4UserInThisSites(LoginRes user, List<Long> siteIds) {
        return memberMapper.existMemberInThisSites(user.getUid(), siteIds, siteIds.size(), Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL4.getLevel()));
    }

    /**
     * 유저가 해당 현장에 속해있는지 (lv3 ~ lv4)
     */
    public boolean lv3ToLv4UserInThisSite(LoginRes user, Long siteId) {
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL4.getLevel()));
    }

    /**
     * 유저가 해당 현장에 속해있는지 (lv2 ~ lv3)
     */
    public boolean lv2ToLv3UserInThisSite(LoginRes user, Long siteId) {
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL3.getLevel()));
    }

    /**
     * 유저가 해당 현장에 속해있는지 (lv2)
     */
    public boolean lv2UserInThisSite(LoginRes user, Long siteId) {
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL2.getLevel()));
    }

    /**
     * 유저가 해당 현장에 속해있는지(lv3)
     */
    public boolean lv3UserInThisSite(LoginRes user, Long siteId) {
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL3.getLevel()));
    }

    /**
     * 유저가 해당 현장들의 관리자 직급인 지 검사 (유저가 인자로 받은 현장들의 lv2나 lv3관리자 인지)
     * @param user
     * @param siteIds
     * @return
     */
    public boolean lv2ToLv3UserInTheSites(LoginRes user, List<Long> siteIds) {
        return memberMapper.existMemberInThisSites(user.getUid(), siteIds, siteIds.size(), Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL3.getLevel()));
    }

    /**
     * 유저가 해당 자재 DATA를 lv3 권한으로서 접근할 수 있는지
     * @param user
     * @param materialId
     * @return
     */
    public boolean userCanAccessThisMaterialAsLv3(LoginRes user, Long materialId) {
        Long siteId = materialMapper.getSiteId(materialId);
        return lv3UserInThisSite(user, siteId);
    }

    /**
     * 유저가 해당 자재 요청 내역에 접근할 수 있는지 (해당 자재 요청에 해당하는 현장에 접근 권한이 있는지) lv2 ~ lv5
     * @param user
     * @param materialRequestId
     * @return
     */
    public boolean userCanAccessThisMaterialRequestAsLv2ToLv5(LoginRes user, Long materialRequestId) {
        Long siteId = materialRequestMapper.getMaterialSiteId(materialRequestId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL5.getLevel()));
    }

    /**
     * 유저가 해당 자재 요청 내역에 접근할 수 있는지 (해당 자재 요청에 해당하는 현장에 접근 권한이 있는지) lv3 ~ lv4
     * @param user
     * @param materialRequestId
     * @return
     */
    public boolean userCanAccessThisMaterialRequestAsLv3ToLv4(LoginRes user, Long materialRequestId) {
        Long siteId = materialRequestMapper.getMaterialSiteId(materialRequestId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL4.getLevel()));
    }

    /**
     * 유저가 해당 자재 요청 내역에 접근할 수 있는지 (해당 자재 요청에 해당하는 현장에 접근 권한이 있는지) lv3 ~ lv5
     * @param user
     * @param materialRequestId
     * @return
     */
    public boolean userCanAccessThisMaterialRequestAsLv3ToLv5(LoginRes user, Long materialRequestId) {
        Long siteId = materialRequestMapper.getMaterialSiteId(materialRequestId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL5.getLevel()));
    }

    /**
     * 유저가 해당 자재 요청 내역에 접근할 수 있는지 (해당 자재 요청에 해당하는 현장에 접근 권한이 있는지) lv3
     * @param user
     * @param materialRequestId
     * @return
     */
    public boolean userCanAccessThisMaterialRequestAsLv3(LoginRes user, Long materialRequestId) {
        Long siteId = materialRequestMapper.getMaterialSiteId(materialRequestId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL3.getLevel()));
    }

    /**
     * 유저가 해당 자재를 요청할 수 있는지 (요청할 자재에 접근 권한이 있는지) lv3 ~ lv5)
     * @param user
     * @param requestMaterialListReqs
     * @return
     */
    public boolean userCanAccessTheMaterialRequestsAsLv3ToLv5(LoginRes user, List<RequestMaterialListReq> requestMaterialListReqs) {
        List<Long> siteIds = requestMaterialListReqs
                .stream()
                .map(RequestMaterialListReq::getSiteId)
                .distinct()
                .toList();
        return memberMapper.existMemberInThisSites(user.getUid(), siteIds, siteIds.size(), Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL5.getLevel()));
    }

    /**
     * 유저가 해당 구매 요청 내역에 접근할 수 있는지 (해당 구매 요청에 해당하는 현장에 접근 권한이 있는지) lv2 ~ lv5
     * @param user
     * @param purchaseRequestId
     * @return
     */
    public boolean userCanAccessThisPurchaseRequestAsLv2ToLv5(LoginRes user, Long purchaseRequestId) {
        Long siteId = purchaseMapper.getMaterialSiteId(purchaseRequestId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL5.getLevel()));
    }

    /**
     * 유저가 해당 구매 요청 내역에 접근할 수 있는지 (해당 구매 요청에 해당하는 현장에 접근 권한이 있는지) lv3 ~ lv4
     * @param user
     * @param materialRequestId
     * @return
     */
    public boolean userCanAccessThisPurchaseRequestAsLv3ToLv4(LoginRes user, Long materialRequestId) {
        Long siteId = purchaseMapper.getMaterialSiteId(materialRequestId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL4.getLevel()));
    }

    /**
     * 유저가 해당 자재를 구매 요청할 수 있는지 (요청할 자재에 접근 권한이 있는지) lv3 ~ lv5)
     * @param user
     * @param purchaseRequestListReqs
     * @return
     */
    public boolean userCanAccessThePurchaseRequestsAsLv3ToLv5(LoginRes user, List<PurchaseRequestListReq> purchaseRequestListReqs) {
        List<Long> siteIds = purchaseRequestListReqs
                .stream()
                .map(PurchaseRequestListReq::getSiteId)
                .distinct()
                .toList();
        return memberMapper.existMemberInThisSites(user.getUid(), siteIds, siteIds.size(), Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL5.getLevel()));
    }

    /**
     * 유저가 해당 구매 요청 내역에 접근할 수 있는지 (해당 구매 요청에 해당하는 현장에 접근 권한이 있는지) lv3 ~ lv5
     * @param user
     * @param purchaseRequestId
     * @return
     */
    public boolean userCanAccessThisPurchaseRequestAsLv3ToLv5(LoginRes user, Long purchaseRequestId) {
        Long siteId = purchaseMapper.getMaterialSiteId(purchaseRequestId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL5.getLevel()));
    }

    /**
     * 유저가 해당 구매 요청 내역에 접근할 수 있는지(해당 구매 요청에 해당하는 현장에 접근 권한이 있는지) lv3
     */
    public boolean userCanAccessThisPurchaseRequestAsLv3(LoginRes user, Long purchaseRequestId) {
        Long siteId = purchaseMapper.getMaterialSiteId(purchaseRequestId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL3.getLevel()));
    }

    /**
     * 유저가 해당 거래처에 접근할 수 있는지(해당 거래처 id에 접근할 권한이 있는지) lv2 ~ lv4
     * @param user
     * @param vendorId
     * @return
     */
    public boolean userCanAccessThisVendorsAsLv2ToLv4(LoginRes user, Long vendorId) {
        Long siteId = vendorMapper.getSiteId(vendorId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL4.getLevel()));
    }

    /**
     * 유저가 해당 거래처에 접근할 수 있는지 (해당 거래처 id에 접근할 권한이 있는지) lv3 ~ lv4
     * @param user
     * @param vendorId
     * @return
     */
    public boolean userCanAccessThisVendorAsLv3ToLv4(LoginRes user, Long vendorId) {
        Long siteId = vendorMapper.getSiteId(vendorId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL4.getLevel()));
    }

    /**
     * 유저가 해당 팀에 접근할 수 있는지 (lv2 ~ lv5)
     */
    public boolean userCanAccessThisTeamAsLv2ToLv5(LoginRes user, Long teamId) {
        Long siteId = teamMapper.getSiteId(teamId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL2.getLevel()), Long.parseLong(Level.LEVEL5.getLevel()));
    }

    public boolean userCanAccessThisTeamAsLv3(LoginRes user, Long teamId) {
        Long siteId = teamMapper.getSiteId(teamId);
        return memberMapper.existMemberInThisSite(user.getUid(), siteId, Long.parseLong(Level.LEVEL3.getLevel()), Long.parseLong(Level.LEVEL3.getLevel()));
    }
}
