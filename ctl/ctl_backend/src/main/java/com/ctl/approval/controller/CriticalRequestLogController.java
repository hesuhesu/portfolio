package com.ctl.approval.controller;

import com.ctl.approval.dto.req.CriticalRequestLogListReq;
import com.ctl.approval.dto.res.CriticalRequestLogListItemRes;
import com.ctl.approval.service.CriticalRequestLogService;
import com.ctl.common.dto.DefaultRes;
import com.ctl.common.model.Member;
import com.ctl.common.page.res.PageRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/critical/log")
@RequiredArgsConstructor
@Tag(name = "요청 로그 관련 API")
public class CriticalRequestLogController {

    private final CriticalRequestLogService criticalRequestLogService;

    @Operation(
            summary = "팀장/본부장 결재자 승인 요청 로그 목록 조회",
            description = """
                    critical_request_log 목록을 페이징 조회합니다.
                    - 관리자(role=2): 전체 조회
                    - 일반 사용자(role≠2): requester_member_id가 본인인 로그만 조회
                    - request_date 기준 기간 필터
                    - 검색어: invoice no, B/L no, 업체명, 요청자명, 결재자명
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"invoiceNo","value":"INV"},{"key":"requesterName","value":"홍"}]
                      허용 key: id, invoiceNo, billOfLandingNumber, companyName, requesterName,
                      approverName, approverPositionName, approverDepartmentName, requestDate,
                      isEmergency, createdAt
                    - sortBy: id, requestDate, createdAt, invoiceNo, billOfLandingNumber,
                      companyName, requesterName, approverName, isEmergency (기본 createdAt DESC)
                    """
    )
    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<CriticalRequestLogListItemRes>>> getCriticalRequestLogs(
            @AuthenticationPrincipal Member member,
            @ParameterObject @ModelAttribute CriticalRequestLogListReq req
    ) {
        return DefaultRes.build(criticalRequestLogService.getCriticalRequestLogs(member, req));
    }
}
