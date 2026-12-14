package com.material.company.mapper;

import java.util.List;

import com.material.company.dto.req.*;
import com.material.mypage.dto.req.UpdCEONameReq;
import org.apache.ibatis.annotations.Mapper;

import com.material.company.dto.res.GetCompanyRes;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;

@Mapper
public interface CompanyMapper {

    List<GetCompanyRes> getListCompany(GetCompanyReq req);

    GetCompanyRes getDetailCompany(Long id);
    
    int getHasOwnCompany(String uid);

    int insertCompany(SetCompanyReq req);

    int updateCompany(Long id, UpdCompanyReq req);

    int updateStatusCompany(Long id, UpdStatusCompanyReq req);
    
    String getLastCompanyCode();

    void updateCEOName(Long id, @Param("req") UpdCEONameReq req);

    Long getMyCompany(String id);

    Long getCompanyCount(String status);

    Long getCompanyCountBefore(@Param("status") String status, @Param("todayStart") LocalDateTime todayStart);
}
