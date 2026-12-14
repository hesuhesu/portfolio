package com.ctl.approval.controller;

import com.ctl.approval.dto.req.ApprovalDocumentListReq;
import com.ctl.approval.dto.req.ApprovalRequestReq;
import com.ctl.approval.dto.res.ApprovalApproverCandidateRes;
import com.ctl.approval.dto.res.ApprovalDocumentDetailRes;
import com.ctl.approval.dto.res.ApprovalDocumentListItemRes;
import com.ctl.approval.service.ApprovalService;
import com.ctl.common.dto.DefaultRes;
import com.ctl.common.page.res.PageRes;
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
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/approval")
@RequiredArgsConstructor
@Tag(name = "승인 처리 API")
public class ApprovalController {

    private final ApprovalService approvalService;

    @Operation(
            summary = "결재 대상자 목록 조회",
            description = """
                    승인 요청 시 지정할 결재자 후보 전체 목록을 조회합니다. (이름 오름차순)
                    - 활성(ACTIVE) 회원 전체 조회
                    - 로그인 사용자(본인) 및 해당 문서 업로드 담당자는 제외
                    """
    )
    @GetMapping("/documents/{id}/members")
    @RequireMenuPermission(menuId = MenuId.APPROVAL, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<List<ApprovalApproverCandidateRes>>> getApproverCandidates(
            @PathVariable Long id
    ) {
        return DefaultRes.build(approvalService.getApproverCandidates(id));
    }

    @Operation(
            summary = "승인 문서 목록 조회",
            description = """
                    승인 처리 대상 문서를 페이징 조회합니다. (기본 page=1, size=10, id DESC)
                    - 대상 상태: WAITING(대기), REQUEST(승인 요청), COMPLETE(승인 완료) — AUTO 제외
                    - startDate, endDate: 요청일(request_date) 범위 (request_date가 null인 문서도 항상 포함)
                    - degree: 위험도 등급 (D0, D1, D2, D3). 미입력 시 전체
                    - status: WAITING, REQUEST, COMPLETE. 미입력 시 전체
                    - searchKeyword: B/L No. 검색
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"billOfLandingNumber","value":"KRPUS"},{"key":"degree","value":"D3"}]
                      허용 key: id, isEmergency, invoiceNo, billOfLandingNumber, degree, requestDate, status
                    - sortBy: id, isEmergency, billOfLandingNumber, degree, totalRuleCount,
                      outOfRangeRuleCount, requestDate, status
                    """
    )
    @GetMapping("/documents")
    @RequireMenuPermission(menuId = MenuId.APPROVAL, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<ApprovalDocumentListItemRes>>> getApprovalDocuments(
            @ParameterObject @ModelAttribute ApprovalDocumentListReq req
    ) {
        return DefaultRes.build(approvalService.getApprovalDocuments(req));
    }

    @Operation(
            summary = "승인 문서 상세 조회",
            description = """
                    승인 문서 상세 정보를 조회합니다.
                    - 등급, B/L No., 요청일자, 업로드 담당자 이름, 결재자 정보, 전체/이탈 Rule 건수
                    - 이탈 Rule 목록 (룰 상세 + 판정 사유)
                    - viewerType: APPROVER(결재자), UPLOADER(업로드 담당자), NONE(해당 없음)
                    """
    )
    @GetMapping("/documents/{id}")
    @RequireMenuPermission(menuId = MenuId.APPROVAL, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<ApprovalDocumentDetailRes>> getApprovalDocumentDetail(
            @PathVariable Long id
    ) {
        return DefaultRes.build(approvalService.getApprovalDocumentDetail(id));
    }

    @Operation(
            summary = "승인 요청",
            description = """
                    업로드 담당자가 승인을 요청합니다.
                    - 업로드 담당자(uploader_id) 본인만 요청 가능
                    - 상태가 WAITING(대기)인 문서만 요청 가능
                    - 이탈(OUT_OF_RANGE) Rule별 reason 선택 입력 (미입력 가능)
                    - approverMemberId: 결재자 1명 지정 (본인 제외)
                    - isEmergency: true 시 결재자에게 긴급 메일 발송
                    - critical_request_log에 요청 로그 저장
                    - 이미 REQUEST(승인 요청) 상태에서 긴급만 지정하려면 POST /documents/{id}/emergency 사용
                    """
    )
    @PostMapping("/documents/{id}/request")
    @RequireMenuPermission(menuId = MenuId.APPROVAL, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> requestApproval(
            @PathVariable Long id,
            @Valid @RequestBody ApprovalRequestReq req
    ) {
        approvalService.requestApproval(id, req);
        return DefaultRes.buildUpdateMsg();
    }

    @Operation(
            summary = "긴급건 요청",
            description = """
                    이미 승인 요청(REQUEST)된 문서에 긴급을 지정합니다.
                    - 업로드 담당자(uploader_id) 본인만 요청 가능
                    - 상태가 REQUEST(승인 요청)인 문서만 가능
                    - 이미 긴급인 문서는 재요청 불가
                    - 결재자·상태·요청일은 유지하고 is_emergency만 true로 변경
                    - 지정된 결재자에게 긴급 메일 발송
                    - 결재 담당자에게 승인 필요(NEED_APPROVE) 알림 발송
                    - critical_request_log에 요청 로그 저장
                    """
    )
    @PostMapping("/documents/{id}/emergency")
    @RequireMenuPermission(menuId = MenuId.APPROVAL, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> requestEmergency(
            @PathVariable Long id
    ) {
        approvalService.requestEmergency(id);
        return DefaultRes.buildUpdateMsg();
    }

    @Operation(
            summary = "승인 처리",
            description = """
                    지정된 결재자가 문서를 승인 완료 처리합니다.
                    - approver_id와 로그인 회원이 일치해야 함
                    - 상태가 REQUEST(승인 요청)인 문서만 승인 가능
                    - 승인 후 상태는 COMPLETE(승인 완료)
                    - 승인 완료 시 DR+파트마스터 기반 최종 결과지 엑셀을 생성해 저장소에 저장하고 final_result에 등록
                    """
    )
    @PostMapping("/documents/{id}/approve")
    @RequireMenuPermission(menuId = MenuId.APPROVAL, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> approveDocument(
            @PathVariable Long id
    ) {
        approvalService.approveDocument(id);
        return DefaultRes.buildUpdateMsg();
    }
}
