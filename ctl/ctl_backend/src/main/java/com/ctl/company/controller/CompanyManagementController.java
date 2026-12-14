package com.ctl.company.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.CompanyCreateReq;
import com.ctl.company.dto.req.CompanyListReq;
import com.ctl.company.dto.req.CompanyUpdateReq;
import com.ctl.company.dto.res.CompanyCreateRes;
import com.ctl.company.dto.res.CompanyDetailRes;
import com.ctl.company.dto.res.CompanyListItemRes;
import com.ctl.company.service.CompanyManagementService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/company")
@RequiredArgsConstructor
@Tag(name = "기본")
@PreAuthorize("hasRole('2')")
public class CompanyManagementController {

    private final CompanyManagementService companyManagementService;

    @Operation(
            summary = "업체 목록 조회",
            description = """
                    업체 목록을 페이징 조회합니다.
                    searchKeyword로 업체명, 업체코드, 담당자 검색이 가능합니다.
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<CompanyListItemRes>>> getCompanies(
            @ParameterObject @ModelAttribute CompanyListReq req
    ) {
        return DefaultRes.build(companyManagementService.getCompanies(req));
    }

    @Operation(summary = "업체 상세 조회", description = "업체 PK로 단일 업체 상세 정보를 조회합니다.")
    @GetMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<CompanyDetailRes>> getCompanyDetail(
            @PathVariable Long id
    ) {
        return DefaultRes.build(companyManagementService.getCompanyDetail(id));
    }

    @Operation(
            summary = "업체 등록",
            description = "업체 정보를 등록합니다. 업체코드·사업자번호는 각각 중복 등록할 수 없습니다. 사업자번호·연락처는 하이픈 없이 숫자만 입력합니다."
    )
    @PostMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<CompanyCreateRes>> createCompany(
            @Valid @RequestBody CompanyCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(companyManagementService.createCompany(req));
    }

    @Operation(
            summary = "업체 수정",
            description = "업체 정보를 수정합니다. 사업자번호·연락처는 하이픈 없이 숫자만 입력합니다."
    )
    @PutMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<CompanyDetailRes>> updateCompany(
            @Valid @RequestBody CompanyUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(companyManagementService.updateCompany(req));
    }

    @Operation(
            summary = "업체 삭제",
            description = """
                    업체를 삭제합니다.
                    진행 현황, Rule, 템플릿 등 연관 데이터가 있으면 삭제할 수 없습니다.
                    """
    )
    @DeleteMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.DELETE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteCompany(
            @PathVariable Long id
    ) {
        companyManagementService.deleteCompany(id);
        return DefaultRes.buildDeleteMsg();
    }
}
