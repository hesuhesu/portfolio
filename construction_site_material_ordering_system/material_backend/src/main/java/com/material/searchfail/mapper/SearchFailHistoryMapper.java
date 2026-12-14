package com.material.searchfail.mapper;

import com.material.common.PaginationReq;
import com.material.searchfail.dto.res.GetSearchFailHistoryRes;
import com.material.user.auth.dto.res.LoginRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface SearchFailHistoryMapper {
    void insertFailHistory(String failKeyword, Long siteId, LoginRes user);
    List<GetSearchFailHistoryRes> getSearchFailList(@Param("page") PaginationReq paginationReq);
    List<GetSearchFailHistoryRes> getSearchFailListPerSiteIds(@Param("page") PaginationReq paginationReq, @Param("siteList") List<Long> siteIds);
}
