package com.material.admin.account.service;

import java.util.List;

import com.material.admin.account.enums.AccountUstatus;
import com.material.admin.company.enums.CompanyStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.material.admin.account.dto.req.GetAdmAccountReq;
import com.material.admin.account.dto.req.UpdUstatusAccount;
import com.material.admin.account.dto.res.GetAdmAccountCountRes;
import com.material.admin.account.dto.res.GetAdmAccountRes;
import com.material.admin.account.mapper.AdmAccountMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdmAccountService {
    private final AdmAccountMapper admAccountMapper;

    public GetAdmAccountCountRes getAdmAccountList(GetAdmAccountReq req) {

        Integer totalCount = admAccountMapper.getAdmAccountListCount(req);
        List<GetAdmAccountRes> list = admAccountMapper.getAdmAccountList(req);

        return GetAdmAccountCountRes.builder()
                .totalCount(totalCount)
                .list(list)
                .build();
    }
    
    @Transactional
    public void updAdmAccountUstatus(UpdUstatusAccount req) {
        for(String uid : req.getUidList()) {
            if(req.getUstatus().equals(AccountUstatus.APPROVED.getStatusCode())) {
                admAccountMapper.updAdmAccountUstatus(uid, req.getUstatus(), CompanyStatus.ACTIVE.getStatusCode());
            }
            else {
                admAccountMapper.updAdmAccountUstatus(uid, req.getUstatus(), CompanyStatus.INACTIVE.getStatusCode());
            }
        }    
    }
    
}

