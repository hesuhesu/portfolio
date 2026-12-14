package com.straumann.user.auth.mapper;

import com.straumann.user.auth.dto.res.SalesTeamRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface SalesTeamMapper {
    List<String> selectMemberSgrpsByLeader(@Param("leaderSgrp") String leaderSgrp);

    Boolean isTeamVendorAccessible(@Param("leaderSgrp") String leaderSgrp, @Param("vendorCode") String vendorCode);

    List<SalesTeamRes> selectTeams();

    SalesTeamRes selectTeam(@Param("teamCode") String teamCode);

    void updateTeamLeader(@Param("teamCode") String teamCode, @Param("leaderSgrp") String leaderSgrp);

    void clearLeaderIfMatches(@Param("leaderSgrp") String leaderSgrp);

    void insertMember(@Param("teamCode") String teamCode, @Param("memberSgrp") String memberSgrp);

    void deleteMember(@Param("teamCode") String teamCode, @Param("memberSgrp") String memberSgrp);

    void deleteMembersBySgrp(@Param("memberSgrp") String memberSgrp);

    List<String> selectMembersByTeam(@Param("teamCode") String teamCode);

    String selectTeamCodeByLeader(@Param("leaderSgrp") String leaderSgrp);

    void updateUserRole(@Param("uid") String uid, @Param("role") String role);

    String selectUserRole(@Param("uid") String uid);

    List<String> selectCeUids();
}
