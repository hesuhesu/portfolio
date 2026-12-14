package com.ctl.company.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.InstructionCreateReq;
import com.ctl.company.dto.req.InstructionListReq;
import com.ctl.company.dto.req.InstructionUpdateReq;
import com.ctl.company.dto.res.InstructionDetailRes;
import com.ctl.company.dto.res.InstructionListItemRes;
import com.ctl.company.service.CompanyInstructionTabService;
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
@RequestMapping("/api/company/{companyId}/instructions")
@RequiredArgsConstructor
@Tag(name = "요청사항(지시사항) 관리")
@PreAuthorize("hasRole('2')")
public class CompanyInstructionTabController {

    private final CompanyInstructionTabService companyInstructionTabService;

    @Operation(
            summary = "지시사항 목록 조회",
            description = """
                    업체별 지시사항 목록을 페이징 조회합니다.
                    작성일(created_at) 기준 기간 필터, 검색어로 제목·내용·지시사항 ID·작성자 검색이 가능합니다.
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"title","value":"원산지"},{"key":"author","value":"홍"}]
                      허용 key: id, instructionId, title, content, author, createdAt
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<InstructionListItemRes>>> getInstructions(
            @PathVariable Long companyId,
            @ParameterObject @ModelAttribute InstructionListReq req
    ) {
        return DefaultRes.build(companyInstructionTabService.getInstructions(companyId, req));
    }

    @Operation(summary = "지시사항 상세 조회", description = "지시사항 PK로 단일 상세 정보를 조회합니다.")
    @GetMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<InstructionDetailRes>> getInstructionDetail(
            @PathVariable Long companyId,
            @PathVariable Long id
    ) {
        return DefaultRes.build(companyInstructionTabService.getInstructionDetail(companyId, id));
    }

    @Operation(
            summary = "지시사항 등록",
            description = "지시사항을 등록합니다. 동일 업체 내 지시사항 ID는 중복 등록할 수 없습니다."
    )
    @PostMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<InstructionDetailRes>> createInstruction(
            @PathVariable Long companyId,
            @Valid @RequestBody InstructionCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(companyInstructionTabService.createInstruction(companyId, req));
    }

    @Operation(summary = "지시사항 수정", description = "지시사항 정보를 수정합니다.")
    @PutMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<InstructionDetailRes>> updateInstruction(
            @PathVariable Long companyId,
            @Valid @RequestBody InstructionUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(companyInstructionTabService.updateInstruction(companyId, req));
    }

    @Operation(summary = "지시사항 삭제", description = "지시사항을 삭제합니다.")
    @DeleteMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.DELETE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteInstruction(
            @PathVariable Long companyId,
            @PathVariable Long id
    ) {
        companyInstructionTabService.deleteInstruction(companyId, id);
        return DefaultRes.buildDeleteMsg();
    }
}
