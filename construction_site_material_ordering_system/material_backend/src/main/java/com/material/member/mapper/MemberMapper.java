package com.material.member.mapper;

import java.time.LocalDate;
import java.util.List;

import com.material.dashboard.dto.res.YearlyMemberCountRes;
import com.material.member.dto.MemberExposurePermissionsDto;
import com.material.mypage.dto.req.UpdCEONameReq;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.material.member.dto.req.GetMemberReq;
import com.material.member.dto.req.SetMemberReq;
import com.material.member.dto.req.UpdMemberReq;
import com.material.member.dto.req.UpdStatusMemberReq;
import com.material.member.dto.res.GetMemberRes;
import com.material.user.auth.dto.res.LoginRes;

@Mapper
public interface MemberMapper {

    List<GetMemberRes> getMemberList(GetMemberReq req);

    
    Integer getMemberListCount(GetMemberReq req);

    GetMemberRes getMemberDetail(String id, Long siteId, Long teamId);

    int insertMember(SetMemberReq req);

    int updateMember(@Param("id") Long id, @Param("req") UpdMemberReq req);

    int updateStatusMember(@Param("user") LoginRes user, @Param("id") Long id, @Param("req") UpdStatusMemberReq req);

    String getMyAdminYn(@Param("uid") String uid);

    String getMemberRoleInThisSite(@Param("uid") String uid, @Param("siteId") Long siteId);

    Long getMemberCount(String status);

    List<YearlyMemberCountRes> selectYearlyMonthlyMemberStats(@Param("yearStart") LocalDate yearStart, @Param("yearEnd") LocalDate yearEnd);

    boolean existMemberInThisSites(@Param("uid") String uid, @Param("siteList") List<Long> siteIds, @Param("siteListSize") int siteListSize, @Param("minimumLevel") Long minimumLevel, @Param("maximumLevel") Long maximumLevel);

    boolean existMemberInThisSite(@Param("uid") String uid, @Param("siteId") Long siteId, @Param("minimumLevel") Long minimumLevel, @Param("maximumLevel") Long maximumLevel);

    void retireCEO(String uid);

    void deleteSiteAccount(String uid);

    void deleteTeamAccount(String uid);

    void deleteUser(String uid);

    int updateCEOName(@Param("uid") String uid, @Param("req") UpdCEONameReq req);

    MemberExposurePermissionsDto getMemberStoredPermissions(@Param("uid") String uid, @Param("siteId") Long siteId);
}
