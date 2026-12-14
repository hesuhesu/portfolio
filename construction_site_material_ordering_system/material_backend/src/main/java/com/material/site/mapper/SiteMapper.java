package com.material.site.mapper;



import java.time.LocalDateTime;

import java.util.List;



import com.material.dashboard.dto.SiteManagerStatsData;

import com.material.mypage.dto.MySiteDto;

import com.material.site.dto.req.*;

import com.material.site.dto.res.GetSiteRes;

import com.material.user.auth.dto.res.LoginRes;

import org.apache.ibatis.annotations.Mapper;

import org.apache.ibatis.annotations.Param;



import com.material.site.dto.res.GetSiteResOld;



@Mapper

public interface SiteMapper {



    /** 현장 상세 조회 */

    GetSiteResOld getSiteDetail(Long id);



    /** 현장 등록 */

    int insertSite(SetSiteReq req);



    /** 현장 업데이트 */

    int updateSite(@Param("id") Long id, @Param("req") UpdSiteReq req);



    /** 현장 상태 업데이트 */

    int updateStatusSite(@Param("id") Long id, @Param("req") UpdStatusSiteReq req);

    

    String getLastSiteCode();



    void enterSite(String uid, Long siteId, String role, String job);



    /** 내가 관리자인 현장 목록 조회*/

    List<MySiteDto> getMySiteList(@Param("uid") String uid, @Param("siteStatus") String siteStatus);



    void deleteAccountSite(@Param("uid") String uid, @Param("siteId") Long siteId);



    int updateMemberSiteRole(@Param("uid") String uid, @Param("siteId") Long siteId, @Param("role") String role, @Param("status") String status, @Param("job") String job, @Param("updaterUid") String updaterUid, @Param("canViewPrice") boolean canViewPrice);



    int bulkUpdateMemberExposureBySiteRole(

            @Param("siteId") Long siteId,

            @Param("role") String role,

            @Param("status") String status,

            @Param("canViewPrice") boolean canViewPrice,

            @Param("updaterUid") String updaterUid,

            @Param("excludedUid") String excludedUid

    );



    String getAccountSiteStatus(@Param("uid") String uid, @Param("siteId") Long siteId);



    void addAccountSite(@Param("uid") String uid, @Param("siteId") Long siteId, @Param("job") String job, @Param("role") String role, @Param("status") String status, @Param("updaterUid") String updaterUid, @Param("canViewPrice") boolean canViewPrice);



    Boolean isExistSiteAccountInThisSite(@Param("user") LoginRes user, @Param("siteId") Long siteId);



    Long getSiteCount(String status);



    Boolean isCompanyHasThisSite(Long companyId, Long siteId);



    Boolean isExistInAccountSite(Long siteId, String uid, String targetLevel);



    SiteManagerStatsData getSiteManagerStats(Long siteId, LocalDateTime todayStart);



    Boolean isCompanyHasTheSites(@Param("companyId") Long companyId, @Param("siteList") List<Long> siteIds, @Param("siteListSize") int siteListSize);



    Boolean isExistInAccountSites(@Param("siteList") List<Long> siteIds, @Param("uid") String uid, @Param("siteListSize") int siteListSize, @Param("targetLevel") String targetLevel);



    List<GetSiteResOld> getSiteListPerCompany(@Param("req") GetSiteListPerCompanyReq req);



    Integer getSiteListPerCompanyCount(@Param("req") GetSiteListPerCompanyReq req);



    List<GetSiteResOld> getMyCompanySiteListOld(@Param("uid") String uid, @Param("req") GetSiteReq req);



    Integer getMyCompanySiteListCount(String uid, GetSiteReq req);



    List<GetSiteResOld> getAllSiteList(@Param("req") GetSiteReq req);



    Integer getAllSiteListCount(@Param("req") GetSiteReq req);



    List<GetSiteRes> getMyCompanySiteList(String uid, GetSiteReq req);

}

