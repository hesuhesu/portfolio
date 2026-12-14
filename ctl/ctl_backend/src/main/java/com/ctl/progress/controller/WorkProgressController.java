package com.ctl.progress.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.progress.dto.req.WorkProgressListReq;
import com.ctl.progress.dto.res.WorkProgressDetailRes;
import com.ctl.progress.dto.res.WorkProgressListRes;
import com.ctl.progress.service.WorkProgressService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
@Tag(name = "업무 진행 현황 API")
public class WorkProgressController {

    private final WorkProgressService workProgressService;

    @Operation(
            summary = "업무 진행 현황 목록 조회",
            description = """
                    progress_status 목록을 페이징 조회합니다. (기본 page=1, size=10)
                    - startDate, endDate: 검증일(validation_datetime) 범위
                    - degree: 위험도 등급 (D0, D1, D2, D3)
                    - status: 상태 (REQUEST, WAITING, COMPLETE, AUTO) — 목록·totalCount에만 적용
                    - searchKeyword: Invoice No., 수입자명(progress_status.company_name) 검색
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"invoiceNo","value":"INV-2026"},{"key":"degree","value":"D3"}]
                      허용 key: id, invoiceNo, billOfLandingNumber, companyName, riskScore,
                      degree, status, isEmergency, validationDatetime
                    - statistics: 통계 카드 (status 드롭다운만 제외, searchField·기간·등급·키워드 동일 적용)
                    - contents[].ruleDecisions: 각 progress_status의 Rule별 판정 결과 (판정 시점 스냅샷)
                    정렬 (단일 컬럼):
                    - sortBy: id(No.), invoiceNo(Invoice No.), billOfLandingNumber(B/L No.),
                      companyName(수입자), degree(등급), status(상태), validationDatetime(검증일)
                      (riskScore 정렬은 DB 컬럼 기준, 응답 필드는 미포함)
                    - sortDirection: ASC, DESC (미입력 시 id DESC)
                    - 다른 컬럼 지정 시 이전 정렬은 무시되고 해당 컬럼만 적용
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.WORK_PROCESS_STATUS, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<WorkProgressListRes>> getWorkProgresses(
            @ModelAttribute WorkProgressListReq req
    ) {
        return DefaultRes.build(workProgressService.getWorkProgresses(req));
    }

    @Operation(
            summary = "업무 진행 현황 상세 조회",
            description = """
                    progress_status ID 기준 상세 화면 데이터를 한 번에 조회합니다.
                    - info: 관리 번호(Invoice No.), B/L No., 수입자, 검증일, 등급
                    - ruleDecisions: Rule별 판정 결과 목록
                    - originDataComparisons: INV↔DR, B/L↔P/L, INV 내부, Part 검증 비교 결과
                    - recentDeclarationMatches: 최근 수입 신고 판단 기준(오늘-1년)
                      invoice_ocr_material.material_no ↔ import_declaration_spec.spec_1(규격1) 매칭
                    - declarationPrevalidation: 신고서 업로드 사전검증 (COMPLETE/AUTO 매칭 시). 없으면 null
                    - 테이블 정렬은 클라이언트에서 처리
                    """
    )
    @GetMapping("/{id}/detail")
    @RequireMenuPermission(menuId = MenuId.WORK_PROCESS_STATUS, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<WorkProgressDetailRes>> getDetail(
            @PathVariable Long id
    ) {
        return DefaultRes.build(workProgressService.getDetail(id));
    }
}
