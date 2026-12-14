package com.ctl.company.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.entity.enums.TemplateDocumentType;
import com.ctl.company.dto.res.TemplateOcrColumnNamesRes;
import com.ctl.company.dto.res.TemplateTypeCountRes;
import com.ctl.company.service.CompanyTemplateService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/templates")
@RequiredArgsConstructor
@Tag(name = "템플릿 관리")
@PreAuthorize("hasRole('2')")
public class TemplateController {

    private final CompanyTemplateService companyTemplateService;

    @Operation(
            summary = "문서유형별 템플릿 총 개수 조회",
            description = """
                    전체 업체 기준 B/L, INVOICE, P/L 템플릿 개수를 조회합니다.
                    선적서류 업로드 탭 건수 표시에 사용합니다.
                    """
    )
    @GetMapping("/type-counts")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<TemplateTypeCountRes>> getTemplateTypeCounts() {
        return DefaultRes.build(companyTemplateService.getTemplateTypeCounts());
    }

    @Operation(
            summary = "문서유형별 OCR 컬럼명 목록 조회",
            description = """
                    템플릿 문서유형(B/L, P/L, INV)별 사용 가능한 OCR 결과 테이블 컬럼명을 조회합니다.
                    - type 미입력: B/L, INV, P/L 전체 목록
                    - type 입력: 해당 유형만 조회 (예: B/L, INV, P/L 또는 BL, INV, PL)
                    """
    )
    @GetMapping("/ocr-column-names/by-document-type")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<List<TemplateOcrColumnNamesRes>>> getOcrColumnNamesByDocumentType(
            @RequestParam(required = false) String type
    ) {
        TemplateDocumentType documentType = null;
        if (type != null && !type.isBlank()) {
            documentType = TemplateDocumentType.fromValue(type);
        }
        return DefaultRes.build(companyTemplateService.getOcrColumnNamesByDocumentType(documentType));
    }
}
