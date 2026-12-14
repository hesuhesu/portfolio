package com.ctl.special.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.page.res.PageRes;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import com.ctl.special.dto.req.CompanyInstructionCreateReq;
import com.ctl.special.dto.req.CompanyInstructionListReq;
import com.ctl.special.dto.req.CompanyInstructionUpdateReq;
import com.ctl.special.dto.res.CompanyInstructionDetailRes;
import com.ctl.special.dto.res.CompanyInstructionListItemRes;
import com.ctl.special.service.CompanyInstructionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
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
@RequestMapping("/api/specials/company-instructions")
@RequiredArgsConstructor
@Tag(name = "업체 지시사항")
//@PreAuthorize("hasRole('2')")
public class CompanyInstructionController {

    private final CompanyInstructionService companyInstructionService;

    @Operation(
            summary = "업체 지시사항 목록 조회",
            description = """
                    업체 지시사항 목록을 페이징 조회합니다.
                    - 작성일(created_at) 기준 기간 필터
                    - 검색어: 내용, 지시사항 ID, 작성자명
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"title","value":"원산지"},{"key":"instructionId","value":"INS"}]
                      허용 key: id, instructionId, title, content, author, createdAt
                    - sortBy: id, instructionId, title, author, createdAt (기본 createdAt DESC)
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<CompanyInstructionListItemRes>>> getCompanyInstructions(
            @ParameterObject @ModelAttribute CompanyInstructionListReq req
    ) {
        return DefaultRes.build(companyInstructionService.getCompanyInstructions(req));
    }

    @Operation(
            summary = "업체 지시사항 등록",
            description = "업체 지시사항을 등록합니다. 지시사항 ID는 중복 등록할 수 없습니다."
    )
    @PostMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<CompanyInstructionDetailRes>> createCompanyInstruction(
            @Valid @RequestBody CompanyInstructionCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(companyInstructionService.createCompanyInstruction(req));
    }

    @Operation(summary = "업체 지시사항 수정", description = "작성자 본인 또는 관리자만 수정할 수 있습니다.")
    @PutMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<CompanyInstructionDetailRes>> updateCompanyInstruction(
            @Valid @RequestBody CompanyInstructionUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(companyInstructionService.updateCompanyInstruction(req));
    }

    @Operation(summary = "업체 지시사항 삭제", description = "작성자 본인 또는 관리자만 삭제할 수 있습니다.")
    @DeleteMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.DELETE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteCompanyInstruction(@PathVariable Long id) {
        companyInstructionService.deleteCompanyInstruction(id);
        return DefaultRes.buildDeleteMsg();
    }
}
