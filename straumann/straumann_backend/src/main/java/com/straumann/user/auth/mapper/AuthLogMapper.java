package com.straumann.user.auth.mapper;

import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.dto.res.MonthlySessionRes;
import com.straumann.user.auth.dto.res.TodaySessionRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface AuthLogMapper {

    void insertLog(@Param("req") LoginRes member);
    List<TodaySessionRes> getTodaySessionList();
    List<MonthlySessionRes> getMonthlySession();
}
