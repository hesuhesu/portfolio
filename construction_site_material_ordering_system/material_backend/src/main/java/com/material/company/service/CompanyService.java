package com.material.company.service;

import java.util.List;

import com.material.company.dto.req.*;
import com.material.member.mapper.MemberMapper;
import com.material.mypage.dto.req.UpdCEONameReq;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.material.common.exception.CommonExceptions;
import com.material.common.exception.enums.ExceptionEnum;
import com.material.company.dto.res.GetCompanyRes;
import com.material.company.mapper.CompanyMapper;
import com.material.user.auth.dto.res.LoginRes;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import static com.material.common.exception.enums.ExceptionEnum.DUPLICATE_HASOWNCOMPANY;

@Service
@RequiredArgsConstructor
@Slf4j
public class CompanyService {

	private final CompanyMapper companyMapper;
    private final MemberMapper memberMapper;

    public List<GetCompanyRes> getListCompany(LoginRes res, GetCompanyReq req) {
        return companyMapper.getListCompany(req);
    }

    public GetCompanyRes getDetailCompany(LoginRes res, Long id) {
        return companyMapper.getDetailCompany(id);
    }
    
    public Long getMyCompanyId(String uid) {
        return companyMapper.getMyCompany(uid);
    }

    @Transactional
    public GetCompanyRes createCompany(LoginRes res, SetCompanyReq req) {
    	
    	int count = companyMapper.getHasOwnCompany(res.getUid());
    	
    	if(count > 0) {
            log.warn("createCompany에러 - user : {}, req : {}, reason : {}", res, req, DUPLICATE_HASOWNCOMPANY.getMessage());
    		throw new CommonExceptions(DUPLICATE_HASOWNCOMPANY);
    	}

        String newCode = generateCompanyCode();
        req.setCompanyCode(newCode);
        req.setUid(res.getUid());

        companyMapper.insertCompany(req);

        return companyMapper.getDetailCompany(req.getCompanyId());
    }


    @Transactional
    public GetCompanyRes updateCompany(LoginRes res, Long id, UpdCompanyReq req) {
        if(req.getCompanyCode() != null && !req.getCompanyCode().isBlank()) {
            // company코드는 수정불가능 하니깐
            req.setCompanyCode("");
        }
    	companyMapper.updateCompany(id, req);
        
        return companyMapper.getDetailCompany(id);
    }

    @Transactional
    public GetCompanyRes updateStatusCompany(LoginRes res, Long id, UpdStatusCompanyReq req) {
    	
    	// 추가 보안 체크: 시스템 관리자만 회사 상태 변경 가능
    	if (res == null || res.getAdminYn() == null || !res.getAdminYn().equals("Y")) {
    		throw new CommonExceptions(ExceptionEnum.AUTHENTICATION_FAILED);
    	}
    	
    	log.info("회사 상태 변경 - 관리자: {}, 회사ID: {}, 상태: {}", res.getUname(), id, req.getStatus());
    	
    	companyMapper.updateStatusCompany(id, req);
        
        return companyMapper.getDetailCompany(id);
    }
    
    public String generateCompanyCode() {

        // DB에서 가장 큰 코드 가져오기
        String lastCode = companyMapper.getLastCompanyCode(); // e.g., "COMP_000014"

        int nextNumber = 1;

        if (lastCode != null) {
            String numberPart = lastCode.substring(5);  // "000014"
            nextNumber = Integer.parseInt(numberPart) + 1;
        }

        return "COMP_" + String.format("%06d", nextNumber);
    }

    public GetCompanyRes updateCEOName(Long id, UpdCEONameReq req) {
        companyMapper.updateCEOName(id, req);
        return companyMapper.getDetailCompany(id);
    }
}
