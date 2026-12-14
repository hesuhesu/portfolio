package com.material.admin.company.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.material.admin.account.dto.req.GetAdmAccountReq;
import com.material.admin.company.dto.req.GetAdmCompanyReq;
import com.material.admin.company.dto.res.GetAdmCompanyRes;
import com.material.company.dto.req.SetCompanyReq;
import com.material.company.dto.req.UpdCompanyReq;
import com.material.company.dto.req.UpdStatusCompanyReq;
import com.material.company.dto.res.GetCompanyRes;

@Mapper
public interface AdmCompanyMapper {

    List<GetAdmCompanyRes> getAdmCompanyList(GetAdmCompanyReq req);
    
    Integer getAdmCompanyListCount(GetAdmCompanyReq req);
    
    GetCompanyRes getDetailCompany(Long id);
    
//    int getHasOwnCompany(String uid);

//    int insertCompany(SetCompanyReq req);

    int updateCompany(Long id, UpdCompanyReq req);

    int updateStatusCompany(Long id, UpdStatusCompanyReq req);
    
//    String getLastCompanyCode();

}
