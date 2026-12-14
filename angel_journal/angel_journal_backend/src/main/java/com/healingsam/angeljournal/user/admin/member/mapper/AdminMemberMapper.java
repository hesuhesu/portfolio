package com.healingsam.angeljournal.user.admin.member.mapper;

import com.healingsam.angeljournal.user.admin.member.dto.res.MemberUsingListRes;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AdminMemberMapper {

    MemberUsingListRes selectMemberUsingList(int schoolOid, int memberOid);

    int deleteByMemberAndSchool(int memberOid, int schoolOid);
}
