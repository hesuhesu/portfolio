package com.material.team.mapper;



import java.time.LocalDateTime;

import java.util.List;



import com.material.dashboard.dto.TeamMemberStatsData;

import com.material.dashboard.dto.TeamStatsData;

import com.material.mypage.dto.MyTeamDto;

import com.material.user.auth.dto.res.LoginRes;

import org.apache.ibatis.annotations.Mapper;

import org.apache.ibatis.annotations.Param;



import com.material.team.dto.req.GetTeamReq;

import com.material.team.dto.req.SetTeamReq;

import com.material.team.dto.req.UpdTeamReq;

import com.material.team.dto.res.GetTeamRes;



@Mapper

public interface TeamMapper {



    List<GetTeamRes> getTeamList(GetTeamReq req);

    

    Integer getTeamListCount(GetTeamReq req);



    GetTeamRes getTeamDetail(Long id);

    Boolean existsBySiteIdAndTeamName(
            @Param("siteId") Long siteId,
            @Param("teamName") String teamName,
            @Param("excludeTeamId") Long excludeTeamId
    );

    int insertTeam(SetTeamReq req);



    int updateTeam(@Param("id") Long id, @Param("req") UpdTeamReq req);



    void deleteTeam(@Param("id") Long id);

    

    void enterTeam(String uid, Long teamId, String job);



    List<MyTeamDto> getMyTeamList(@Param("uid") String uid, @Param("siteStatus") String siteStatus);



    void addAccountTeam(@Param("uid") String uid, @Param("teamId") Long teamId, @Param("job") String job, @Param("status") String status, @Param("role") String role, @Param("updaterUid") String updaterUid, @Param("canViewPrice") boolean canViewPrice);



    String getAccountTeamStatus(@Param("uid") String uid, @Param("teamId") Long teamId);



    void deleteAccountTeam(@Param("uid") String uid, @Param("siteId") Long siteId);



    int updateAccountTeam(@Param("uid") String uid, @Param("siteId") Long siteId, @Param("changeTeamId") Long teamId, @Param("status") String status, @Param("job") String job, @Param("role") String role, @Param("updaterUid") String updaterUid, @Param("canViewPrice") boolean canViewPrice);

    /** 현장 내 팀원 소속팀명 */
    String getTeamNameByUserAndSite(@Param("uid") String uid, @Param("siteId") Long siteId);



    int bulkUpdateMemberExposureBySiteRole(

            @Param("siteId") Long siteId,

            @Param("role") String role,

            @Param("status") String status,

            @Param("canViewPrice") boolean canViewPrice,

            @Param("updaterUid") String updaterUid,

            @Param("excludedUid") String excludedUid

    );



    Boolean isExistTeamAccountInThisSite(@Param("user") LoginRes user, @Param("siteId") Long siteId);



    Boolean isExistTeamAccountInThisTeam(@Param("user") LoginRes user, @Param("teamId") Long teamId);



    TeamMemberStatsData getTeamMemberStats(Long siteId, LocalDateTime todayStart);



    TeamStatsData getTeamCount(Long siteId, LocalDateTime todayStart);



    Long getSiteId(Long teamId);



    void updateAccountTeamToDefault(Long id);

}

