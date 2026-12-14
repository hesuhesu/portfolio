package com.ctl.company.service;

import com.ctl.common.entity.Company;
import com.ctl.common.entity.PartMaster;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.CompanyCreateReq;
import com.ctl.company.dto.req.CompanyListReq;
import com.ctl.company.dto.req.CompanyUpdateReq;
import com.ctl.company.dto.res.CompanyCreateRes;
import com.ctl.company.dto.res.CompanyDetailRes;
import com.ctl.company.dto.res.CompanyListItemRes;
import com.ctl.company.mapper.CompanyManagementMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.COMPANY_BUSINESS_NUMBER_DUPLICATE;
import static com.ctl.common.exception.enums.ExceptionEnum.COMPANY_CODE_DUPLICATE;
import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.STATE_NOT_ALLOWED;

@Service
@RequiredArgsConstructor
@Slf4j
public class CompanyManagementService {

    private final CompanyManagementMapper companyManagementMapper;

    @Transactional(readOnly = true)
    public PageRes<CompanyListItemRes> getCompanies(CompanyListReq req) {
        CompanyListReq pageReq = req != null ? req : new CompanyListReq();

        int page = Math.max(pageReq.getPage(), 1);
        int size = pageReq.getSize() > 0 ? pageReq.getSize() : 20;
        pageReq.setPage(page);
        pageReq.setSize(size);

        String searchKeyword = normalizeSearchKeyword(pageReq.getSearchKeyword());

        int totalCount = companyManagementMapper.countCompanies(searchKeyword);
        List<CompanyListItemRes> contents = companyManagementMapper.findCompanies(
                searchKeyword,
                pageReq.getOffset(),
                size
        );

        return PageRes.of(contents, page, size, totalCount);
    }

    @Transactional(readOnly = true)
    public CompanyDetailRes getCompanyDetail(Long companyId) {
        return requireCompanyDetail(companyId);
    }

    @Transactional
    public CompanyCreateRes createCompany(CompanyCreateReq req) {
        String name = req.getName().trim();
        String code = req.getCode().trim();
        String businessNumber = req.getBusinessNumber().trim();
        String manager = req.getManager().trim();
        String phone = req.getPhone().trim();
        String email = req.getEmail().trim();

        validateUniqueCompanyFields(code, businessNumber, null);

        Long actorId = resolveCurrentMemberId();

        Company company = Company.builder()
                .name(name)
                .code(code)
                .manager(manager)
                .phone(phone)
                .email(email)
                .businessNumber(businessNumber)
                .createdBy(actorId)
                .updatedBy(actorId)
                .build();
        companyManagementMapper.insertCompany(company);

        PartMaster partMaster = PartMaster.builder()
                .companyId(company.getId())
                .status('1')
                .createdBy(actorId)
                .updatedBy(actorId)
                .build();
        companyManagementMapper.insertPartMaster(partMaster);

        CompanyDetailRes saved = requireCompanyDetail(company.getId());

        log.info("업체 등록 완료 - companyId={}, code={}, partMasterId={}",
                saved.getId(), code, partMaster.getId());

        return toCreateRes(saved);
    }

    @Transactional
    public CompanyDetailRes updateCompany(CompanyUpdateReq req) {
        companyManagementMapper.findCompanyById(req.getId())
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        String name = req.getName().trim();
        String code = req.getCode().trim();
        String businessNumber = req.getBusinessNumber().trim();
        String manager = req.getManager().trim();
        String phone = req.getPhone().trim();
        String email = req.getEmail().trim();

        validateUniqueCompanyFields(code, businessNumber, req.getId());

        Company company = Company.builder()
                .id(req.getId())
                .name(name)
                .code(code)
                .manager(manager)
                .phone(phone)
                .email(email)
                .businessNumber(businessNumber)
                .updatedBy(resolveCurrentMemberId())
                .build();
        companyManagementMapper.updateCompany(company);

        CompanyDetailRes saved = requireCompanyDetail(req.getId());

        log.info("업체 수정 완료 - companyId={}, code={}", req.getId(), code);

        return saved;
    }

    @Transactional
    public void deleteCompany(Long companyId) {
        companyManagementMapper.findCompanyById(companyId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (companyManagementMapper.hasCompanyDependencies(companyId)) {
            log.warn("업체 삭제 불가 - 연관 데이터 존재: companyId={}", companyId);
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [연관 데이터가 있는 업체]");
        }

        companyManagementMapper.deleteCompanyById(companyId);

        log.info("업체 삭제 완료 - companyId={}", companyId);
    }

    /** 업체코드·사업자번호 UNIQUE 검증 (등록/수정 공통) */
    private void validateUniqueCompanyFields(String code, String businessNumber, Long excludeCompanyId) {
        boolean codeDuplicated = excludeCompanyId == null
                ? companyManagementMapper.existsByCode(code)
                : companyManagementMapper.existsByCodeExcludingId(code, excludeCompanyId);
        if (codeDuplicated) {
            log.warn("업체코드 중복 - code={}, excludeCompanyId={}", code, excludeCompanyId);
            throw new CommonExceptions(COMPANY_CODE_DUPLICATE);
        }

        boolean businessNumberDuplicated = excludeCompanyId == null
                ? companyManagementMapper.existsByBusinessNumber(businessNumber)
                : companyManagementMapper.existsByBusinessNumberExcludingId(businessNumber, excludeCompanyId);
        if (businessNumberDuplicated) {
            log.warn("사업자번호 중복 - businessNumber={}, excludeCompanyId={}", businessNumber, excludeCompanyId);
            throw new CommonExceptions(COMPANY_BUSINESS_NUMBER_DUPLICATE);
        }
    }

    private CompanyDetailRes requireCompanyDetail(Long companyId) {
        return companyManagementMapper.findCompanyDetailById(companyId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));
    }

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (searchKeyword == null || searchKeyword.isBlank()) {
            return null;
        }
        return searchKeyword.trim();
    }

    /** JWT 인증 principal에서 현재 로그인 member PK 추출 */
    private Long resolveCurrentMemberId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof Member member) {
            return member.getId();
        }
        return null;
    }

    private CompanyCreateRes toCreateRes(CompanyDetailRes detail) {
        return CompanyCreateRes.builder()
                .id(detail.getId())
                .name(detail.getName())
                .code(detail.getCode())
                .businessNumber(detail.getBusinessNumber())
                .manager(detail.getManager())
                .phone(detail.getPhone())
                .email(detail.getEmail())
                .createdAt(detail.getCreatedAt())
                .updatedAt(detail.getUpdatedAt())
                .createdBy(detail.getCreatedBy())
                .updatedBy(detail.getUpdatedBy())
                .build();
    }
}
