package com.ctl.company.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.excel.ExcelDownloadSupport;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.req.DecisionLogCreateReq;
import com.ctl.company.dto.req.DecisionLogExportReq;
import com.ctl.company.dto.req.DecisionLogListReq;
import com.ctl.company.dto.req.DecisionLogUpdateReq;
import com.ctl.company.dto.res.DecisionLogDetailRes;
import com.ctl.company.dto.res.DecisionLogListItemRes;
import com.ctl.company.service.CompanyDecisionLogService;
import com.ctl.company.support.CompanyDecisionLogListExcelColumns;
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
@RequestMapping("/api/company/{companyId}/decision-logs")
@RequiredArgsConstructor
@Tag(name = "특이사항(판단로그) 관리")
@PreAuthorize("hasRole('2')")
public class CompanyDecisionLogController {

    private final CompanyDecisionLogService companyDecisionLogService;

    @Operation(
            summary = "판단로그 목록 조회",
            description = """
                    업체별 판단로그 목록을 페이징 조회합니다.
                    작성일(created_at) 기준 기간 필터, 검색어로 내용·관련 INV·작성자 검색이 가능합니다.
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"inv","value":"INV-2026"},{"key":"author","value":"홍"}]
                      허용 key: id, logId, content, inv, author, createdAt
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.SIGNIFICANT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<DecisionLogListItemRes>>> getDecisionLogs(
            @PathVariable Long companyId,
            @ParameterObject @ModelAttribute DecisionLogListReq req
    ) {
        return DefaultRes.build(companyDecisionLogService.getDecisionLogs(companyId, req));
    }

    @Operation(
            summary = "판단로그 목록 엑셀 추출",
            description = """
                    업체별 판단로그 목록 조회와 동일한 필터(startDate, endDate, searchKeyword, searchField, sortBy, sortDirection)로
                    전체 데이터를 엑셀 파일로 다운로드합니다.
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"inv","value":"INV-2026"}]
                      허용 key: id, logId, content, inv, author, createdAt
                    """
    )
    @GetMapping("/export")
    @RequireMenuPermission(menuId = MenuId.SIGNIFICANT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<byte[]> exportDecisionLogs(
            @PathVariable Long companyId,
            @ParameterObject @ModelAttribute DecisionLogExportReq req
    ) {
        byte[] content = companyDecisionLogService.exportDecisionLogs(companyId, req);
        return ExcelDownloadSupport.asAttachment(content, CompanyDecisionLogListExcelColumns.FILE_NAME);
    }

    @Operation(summary = "판단로그 상세 조회", description = "판단로그 PK로 단일 상세 정보를 조회합니다.")
    @GetMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.SIGNIFICANT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<DecisionLogDetailRes>> getDecisionLogDetail(
            @PathVariable Long companyId,
            @PathVariable Long id
    ) {
        return DefaultRes.build(companyDecisionLogService.getDecisionLogDetail(companyId, id));
    }

    @Operation(
            summary = "판단로그 등록",
            description = "판단로그를 등록합니다. 동일 업체 내 판단로그 ID는 중복 등록할 수 없습니다."
    )
    @PostMapping
    @RequireMenuPermission(menuId = MenuId.SIGNIFICANT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<DecisionLogDetailRes>> createDecisionLog(
            @PathVariable Long companyId,
            @Valid @RequestBody DecisionLogCreateReq req
    ) {
        return DefaultRes.buildCreateMsg(companyDecisionLogService.createDecisionLog(companyId, req));
    }

    @Operation(summary = "판단로그 수정", description = "판단로그 정보를 수정합니다.")
    @PutMapping
    @RequireMenuPermission(menuId = MenuId.SIGNIFICANT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<DecisionLogDetailRes>> updateDecisionLog(
            @PathVariable Long companyId,
            @Valid @RequestBody DecisionLogUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(companyDecisionLogService.updateDecisionLog(companyId, req));
    }

    @Operation(summary = "판단로그 삭제", description = "판단로그를 삭제합니다.")
    @DeleteMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.SIGNIFICANT, permissions = MenuPermissionBit.DELETE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteDecisionLog(
            @PathVariable Long companyId,
            @PathVariable Long id
    ) {
        companyDecisionLogService.deleteDecisionLog(companyId, id);
        return DefaultRes.buildDeleteMsg();
    }
}
