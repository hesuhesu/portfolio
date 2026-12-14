package com.ctl.company.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.OcrColumnCreateReq;
import com.ctl.company.dto.req.OcrColumnReorderReq;
import com.ctl.company.dto.req.OcrColumnUpdateReq;
import com.ctl.company.dto.req.TemplateCreateReq;
import com.ctl.company.dto.req.TemplateListReq;
import com.ctl.company.dto.req.TemplateUpdateReq;
import com.ctl.company.dto.res.OcrColumnRes;
import com.ctl.company.dto.res.TemplateCreateRes;
import com.ctl.company.dto.res.TemplateDetailRes;
import com.ctl.company.dto.res.TemplateListItemRes;
import com.ctl.company.service.CompanyTemplateService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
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
@RequestMapping("/api/company/{companyId}/templates")
@RequiredArgsConstructor
@Tag(name = "템플릿 관리")
@PreAuthorize("hasRole('2')")
public class CompanyTemplateController {

    private final CompanyTemplateService companyTemplateService;

    @Operation(
            summary = "템플릿 목록 조회",
            description = """
                    업체별 템플릿 목록을 페이징 조회합니다.
                    OCR 컬럼 수, 템플릿명, 문서유형을 반환합니다.
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<TemplateListItemRes>>> getTemplates(
            @PathVariable Long companyId,
            @ParameterObject @ModelAttribute TemplateListReq req
    ) {
        return DefaultRes.build(companyTemplateService.getTemplates(companyId, req));
    }

    @Operation(
            summary = "템플릿 상세 조회",
            description = "템플릿 PK로 기본정보와 OCR 컬럼 목록을 조회합니다."
    )
    @GetMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<TemplateDetailRes>> getTemplateDetail(
            @PathVariable Long companyId,
            @PathVariable Long id
    ) {
        return DefaultRes.build(companyTemplateService.getTemplateDetail(companyId, id));
    }

    @Operation(summary = "템플릿 기본정보 등록", description = "템플릿 기본정보를 등록합니다.")
    @PostMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<TemplateCreateRes>> createTemplate(
            @PathVariable Long companyId,
            @Valid @RequestBody TemplateCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(companyTemplateService.createTemplate(companyId, req));
    }

    @Operation(summary = "템플릿 기본정보 수정", description = "템플릿 기본정보를 수정합니다.")
    @PutMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<TemplateDetailRes>> updateTemplate(
            @PathVariable Long companyId,
            @Valid @RequestBody TemplateUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(companyTemplateService.updateTemplate(companyId, req));
    }

    @Operation(
            summary = "템플릿 삭제",
            description = "템플릿과 하위 OCR 컬럼을 함께 삭제합니다."
    )
    @DeleteMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.DELETE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteTemplate(
            @PathVariable Long companyId,
            @PathVariable Long id
    ) {
        companyTemplateService.deleteTemplate(companyId, id);
        return DefaultRes.buildDeleteMsg();
    }

    @Operation(
            summary = "템플릿별 OCR 컬럼명 허용 목록 조회",
            description = """
                    템플릿 PK로 문서유형을 확인한 뒤, 사용 가능한 OCR 결과 테이블 컬럼명 목록을 반환합니다.
                    """
    )
    @GetMapping("/{templateId}/ocr-column-names")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<List<String>>> getAllowedOcrColumnNames(
            @PathVariable Long companyId,
            @PathVariable Long templateId
    ) {
        return DefaultRes.build(companyTemplateService.getAllowedOcrColumnNames(companyId, templateId));
    }

    @Operation(summary = "OCR 컬럼 단일 추가", description = """
            템플릿에 OCR 추출 컬럼을 추가합니다.
            columnName은 문서유형별 OCR 결과 테이블 컬럼명(snake_case)만 허용됩니다.
            """)
    @PostMapping("/ocr-columns")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<OcrColumnRes>> createOcrColumn(
            @PathVariable Long companyId,
            @Valid @RequestBody OcrColumnCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(companyTemplateService.createOcrColumn(companyId, req));
    }

    @Operation(summary = "OCR 컬럼 단일 수정", description = "OCR 추출 컬럼 정보를 수정합니다.")
    @PutMapping("/ocr-columns")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<OcrColumnRes>> updateOcrColumn(
            @PathVariable Long companyId,
            @Valid @RequestBody OcrColumnUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(companyTemplateService.updateOcrColumn(companyId, req));
    }

    @Operation(
            summary = "OCR 컬럼 순서 변경",
            description = """
                    드래그 앤 드롭으로 변경된 컬럼 순서를 저장합니다.
                    ocrColumnIds 배열에 화면에 보이는 순서대로 컬럼 PK를 모두 넣어 요청합니다.
                    (첫 번째 = order 1, 두 번째 = order 2 ...)
                    """
    )
    @PutMapping("/ocr-columns/reorder")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<List<OcrColumnRes>>> reorderOcrColumns(
            @PathVariable Long companyId,
            @Valid @RequestBody OcrColumnReorderReq req
    ) {
        return DefaultRes.buildUpdateMsg(companyTemplateService.reorderOcrColumns(companyId, req));
    }

    @Operation(summary = "OCR 컬럼 단일 삭제", description = "OCR 추출 컬럼을 삭제합니다.")
    @DeleteMapping("/ocr-columns/{ocrColumnId}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.DELETE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteOcrColumn(
            @PathVariable Long companyId,
            @PathVariable Long ocrColumnId
    ) {
        companyTemplateService.deleteOcrColumn(companyId, ocrColumnId);
        return DefaultRes.buildDeleteMsg();
    }
}
