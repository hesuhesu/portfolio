package com.healingsam.angeljournal.user.login.log.mapper;

import com.healingsam.angeljournal.user.domain.LoginLog;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface LoginLogMapper {

    List<LoginLog> selectByMember(int bang1004MemberOid);
}
