package com.ctl.special.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.excel.ExcelDownloadSupport;
import com.ctl.common.page.res.PageRes;
import com.ctl.company.dto.res.DecisionLogDetailRes;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import com.ctl.special.dto.req.DecisionLogExportReq;
import com.ctl.special.dto.req.DecisionLogListReq;
import com.ctl.special.dto.res.DecisionLogListItemRes;
import com.ctl.special.service.DecisionLogService;
import com.ctl.special.support.DecisionLogListExcelColumns;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/specials/decision-logs")
@RequiredArgsConstructor
@Tag(name = "전체 판단로그")
//@PreAuthorize("hasRole('2')")
public class DecisionLogController {

    private final DecisionLogService decisionLogService;

    @Operation(
            summary = "판단로그 목록 조회",
            description = """
                    전체 업체 판단로그 목록을 페이징 조회합니다.
                    - 작성일(created_at) 기준 기간 필터
                    - 검색어: 내용, 관련 INV, 작성자명
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"inv","value":"INV-2026"},{"key":"author","value":"홍"}]
                      허용 key: id, logId, content, inv, author, createdAt
                    - sortBy: id, logId, content, inv, author, createdAt (기본 createdAt DESC)
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<DecisionLogListItemRes>>> getDecisionLogs(
            @ParameterObject @ModelAttribute DecisionLogListReq req
    ) {
        return DefaultRes.build(decisionLogService.getDecisionLogs(req));
    }

    @Operation(
            summary = "판단로그 목록 엑셀 추출",
            description = """
                    판단로그 목록 조회와 동일한 필터(startDate, endDate, searchKeyword, sortBy, sortDirection)로
                    전체 데이터를 엑셀 파일로 다운로드합니다.
                    """
    )
    @GetMapping("/export")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<byte[]> exportDecisionLogs(
            @ParameterObject @ModelAttribute DecisionLogExportReq req
    ) {
        byte[] content = decisionLogService.exportDecisionLogs(req);
        return ExcelDownloadSupport.asAttachment(content, DecisionLogListExcelColumns.FILE_NAME);
    }

    @Operation(summary = "판단로그 상세 조회", description = "판단로그 PK로 단일 상세 정보를 조회합니다.")
    @GetMapping("/{id}")
    @RequireMenuPermission(menuId = MenuId.BUSINESS_MANAGEMENT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<DecisionLogDetailRes>> getDecisionLogDetail(
            @PathVariable Long id
    ) {
        return DefaultRes.build(decisionLogService.getDecisionLogDetail(id));
    }
}
