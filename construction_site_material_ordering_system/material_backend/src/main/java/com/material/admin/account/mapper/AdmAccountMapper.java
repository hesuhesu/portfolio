package com.material.admin.account.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.material.admin.account.dto.req.GetAdmAccountReq;
import com.material.admin.account.dto.res.GetAdmAccountRes;
import com.material.common.TotalCountRes;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface AdmAccountMapper {

    List<GetAdmAccountRes> getAdmAccountList(GetAdmAccountReq req);
    
    Integer getAdmAccountListCount(GetAdmAccountReq req);
    
    void updAdmAccountUstatus(@Param("uid") String uid, @Param("ustatus") String ustatus, @Param("companyStatus") String companyStatus);

}
