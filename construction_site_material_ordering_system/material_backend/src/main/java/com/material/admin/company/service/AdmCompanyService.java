package com.material.admin.company.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.material.admin.company.dto.req.GetAdmCompanyReq;
import com.material.admin.company.dto.res.GetAdmCompanyCountRes;
import com.material.admin.company.dto.res.GetAdmCompanyRes;
import com.material.admin.company.mapper.AdmCompanyMapper;
import com.material.company.dto.req.UpdCompanyReq;
import com.material.company.dto.req.UpdStatusCompanyReq;
import com.material.company.dto.res.GetCompanyRes;
import com.material.user.auth.dto.res.LoginRes;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdmCompanyService {

    private final AdmCompanyMapper admCompanyMapper;

    public GetAdmCompanyCountRes getAdmCompanyList(GetAdmCompanyReq req) {
    	
    	List<GetAdmCompanyRes> list = admCompanyMapper.getAdmCompanyList(req);
    	Integer totalCount = admCompanyMapper.getAdmCompanyListCount(req);
        
    	return GetAdmCompanyCountRes.builder()
                .totalCount(totalCount)
                .list(list)
                .build();
    }
     
//    @Transactional
//    public GetCompanyRes createCompany(LoginRes res, SetCompanyReq req) {
//    	
//    	int count = admCompanyMapper.getHasOwnCompany(res.getUid());
//    	
//    	if(count > 0) {
//    		throw new CommonExceptions(ExceptionEnum.DUPLICATE_HASOWNCOMPANY);
//    	}
//
//        String newCode = generateCompanyCode();
//        req.setCompanyCode(newCode);
//
//        admCompanyMapper.insertCompany(req);
//
//        return admCompanyMapper.getDetailCompany(req.getCompanyId());
//    }
    
    
    public GetCompanyRes getDetailCompany(LoginRes res, Long id) {
        return admCompanyMapper.getDetailCompany(id);
    }

    @Transactional
    public GetCompanyRes updateCompany(LoginRes res, Long id, UpdCompanyReq req) {
        
    	admCompanyMapper.updateCompany(id, req);
        
        return admCompanyMapper.getDetailCompany(id);
    }

    @Transactional
    public GetCompanyRes updateStatusCompany(LoginRes res, Long id, UpdStatusCompanyReq req) {
    	
    	admCompanyMapper.updateStatusCompany(id, req);
        
        return admCompanyMapper.getDetailCompany(id);
    }
    
//    public String generateCompanyCode() {
//
//        // DB에서 가장 큰 코드 가져오기
//        String lastCode = admCompanyMapper.getLastCompanyCode(); // e.g., "COMP_000014"
//
//        int nextNumber = 1;
//
//        if (lastCode != null) {
//            String numberPart = lastCode.substring(5);  // "000014"
//            nextNumber = Integer.parseInt(numberPart) + 1;
//        }
//
//        return "COMP_" + String.format("%06d", nextNumber);
//    }
    
}

