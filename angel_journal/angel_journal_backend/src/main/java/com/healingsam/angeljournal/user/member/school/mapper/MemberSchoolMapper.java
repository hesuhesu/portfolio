package com.healingsam.angeljournal.user.member.school.mapper;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.domain.MemberSchool;
import com.healingsam.angeljournal.user.member.school.dto.res.BelongWithRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MemberSchoolMapper {

    List<MemberSchool> selectByMember(int memberOid);

    Optional<MemberSchool> selectByMemberAndSchool(int memberOid, int schoolOid, YN approvedYn);

    List<String> selectSchoolAdminName(int schoolOid);

    List<Integer> selectSchoolOidsByMemberOid(int memberOid);

    boolean existsAdmin(int schoolOid, int memberOid);

    boolean existsSchoolAdmin(int schoolOid);

    boolean existsOriginSchoolUser(int schoolOid);

    boolean hasAdmin(int memberOid);

    List<MemberSchool> selectBySchool(int schoolOid);

    boolean isSchoolAdmin(int schoolOid, int memberOid);

    List<BelongWithRes> selectBelongWithList(int memberOid1, int memberOid2);

    int updateByMemberAndSchool(MemberSchool memberSchool);

    int insertMemberSchool(MemberSchool memberSchool);

    int deleteByMemberAndSchool(int memberOid, int schoolOid);

    boolean hasSchool(int memberOid);

    boolean hasSchoolAllCase(int memberOid, Integer schoolOid);

    int deleteByMemberOid(int memberOid);
}
