package com.ctl.dashboard.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.page.res.PageRes;
import com.ctl.dashboard.dto.req.DashboardWorkListReq;
import com.ctl.dashboard.dto.res.DashboardSummaryRes;
import com.ctl.dashboard.dto.res.DashboardWorkListItemRes;
import com.ctl.dashboard.service.DashboardService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@Tag(name = "대시보드 API")
@Slf4j
@RequireMenuPermission(menuId = MenuId.DASHBOARD, permissions = MenuPermissionBit.VIEW)
public class DashboardController {

    private final DashboardService dashboardService;

    @Operation(
            summary = "대시보드 요약 통계 조회",
            description = """
                    메인 대시보드 카드용 집계 수치를 조회합니다.
                    - todayUploadCount: validation_datetime이 오늘인 건수
                    - reviewNeededCount: status가 WAITING 또는 REQUEST인 건수
                    - approvalPendingCount: status가 REQUEST인 건수
                    - approvalCompleteCount: status가 COMPLETE인 건수
                    """
    )
    @GetMapping("/summary")
    public ResponseEntity<DefaultRes.ApiResponse<DashboardSummaryRes>> getSummary() {
        return DefaultRes.build(dashboardService.getSummary());
    }

    @Operation(
            summary = "진행중인 업무 목록 조회",
            description = """
                    메인 대시보드 진행중인 업무 테이블용 목록을 페이징 조회합니다. (기본 page=1, size=20)
                    - degree: 위험도 등급 (D0~D3)
                    - status: 승인 상태 (REQUEST, WAITING, COMPLETE, AUTO)
                    - isEmergency: 긴급 여부
                    - startDate, endDate: 검증일(validation_datetime) 범위
                    - billOfLandingNumber: B/L No. 부분 일치 검색
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"billOfLandingNumber","value":"KRPUS"},{"key":"degree","value":"D3"}]
                      허용 key: id, degree, status, billOfLandingNumber, reviewNeededCount,
                      isEmergency, uploaderName, riskScore, validationDatetime
                    정렬 (단일 컬럼):
                    - sortBy: degree, status, billOfLandingNumber, reviewNeededCount,
                      isEmergency, uploaderName, riskScore, validationDatetime (기본 validationDatetime DESC)
                    - sortDirection: ASC, DESC
                    """
    )
    @GetMapping("/works")
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<DashboardWorkListItemRes>>> getWorks(
            @ModelAttribute DashboardWorkListReq req
    ) {
        return DefaultRes.build(dashboardService.getWorks(req));
    }
}
