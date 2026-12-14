package com.ctl.approval.service;

import com.ctl.approval.dto.enums.ApprovalViewerType;
import com.ctl.approval.dto.req.ApprovalDocumentListReq;
import com.ctl.approval.dto.req.ApprovalOutOfRangeRuleReasonReq;
import com.ctl.approval.dto.req.ApprovalRequestReq;
import com.ctl.approval.dto.res.ApprovalApproverCandidateRes;
import com.ctl.approval.dto.res.ApprovalDocumentDetailRes;
import com.ctl.approval.dto.res.ApprovalDocumentDetailRow;
import com.ctl.approval.dto.res.ApprovalDocumentListItemRes;
import com.ctl.approval.dto.res.ApprovalMemberContactRow;
import com.ctl.approval.dto.res.ApprovalMemberRes;
import com.ctl.approval.dto.res.ApprovalOutOfRangeRuleRes;
import com.ctl.approval.dto.res.ApprovalOutOfRangeRuleRow;
import com.ctl.approval.dto.res.ApprovalRuleDetailRes;
import com.ctl.approval.mapper.ApprovalMapper;
import com.ctl.approval.mapper.CriticalRequestLogMapper;
import com.ctl.approval.support.ApprovalDocumentListSortColumns;
import com.ctl.approval.support.ApprovalEmergencyEmailNotifier;
import com.ctl.common.entity.CriticalRequestLog;
import com.ctl.common.entity.Notification;
import com.ctl.common.entity.enums.NotificationType;
import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.approval.support.ApprovalDocumentListSearchColumns;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;

import com.ctl.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.ACCESS_DENIED;
import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.DUPLICATE_OPERATION;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;
import static com.ctl.common.exception.enums.ExceptionEnum.STATE_NOT_ALLOWED;

/**
 * 승인 처리 서비스.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ApprovalService {

    /** 승인 문서 목록에 노출 가능한 상태 */
    private static final Set<WorkProgressStatus> ALLOWED_STATUSES = Set.of(
            WorkProgressStatus.WAITING,
            WorkProgressStatus.REQUEST,
            WorkProgressStatus.COMPLETE
    );

    private final NotificationService notificationService;
    private final FinalResultExcelService finalResultExcelService;

    private final ApprovalMapper approvalMapper;
    private final ApprovalEmergencyEmailNotifier approvalEmergencyEmailNotifier;
    private final CriticalRequestLogMapper criticalRequestLogMapper;
    private final SearchFieldParser searchFieldParser;


    /**
     * 승인 문서 목록 조회 (페이징).
     */
    @Transactional(readOnly = true)
    public PageRes<ApprovalDocumentListItemRes> getApprovalDocuments(ApprovalDocumentListReq req) {
        ApprovalDocumentListReq listReq = req != null ? req : new ApprovalDocumentListReq();

        int page = Math.max(listReq.getPage(), 1);
        int size = listReq.getSize() > 0 ? listReq.getSize() : ApprovalDocumentListReq.DEFAULT_SIZE;
        listReq.setPage(page);
        listReq.setSize(size);

        WorkProgressStatus statusFilter = resolveStatusFilter(listReq.getStatus());
        String searchKeyword = normalizeSearchKeyword(listReq.getSearchKeyword());
        List<ResolvedSearchField> searchFields =
                searchFieldParser.resolve(listReq.getSearchField(), ApprovalDocumentListSearchColumns.ALLOWED);
        String orderBy = PageSortResolver.resolveOrderBy(
                listReq.getSortBy(),
                listReq.getSortDirection(),
                ApprovalDocumentListSortColumns.ALLOWED,
                ApprovalDocumentListSortColumns.DEFAULT_SORT_BY,
                ApprovalDocumentListSortColumns.DEFAULT_DIRECTION
        );

        int totalCount = approvalMapper.countApprovalDocuments(
                listReq.getStartDate(),
                listReq.getEndDate(),
                listReq.getDegree(),
                statusFilter,
                searchKeyword,
                searchFields
        );

        List<ApprovalDocumentListItemRes> contents = approvalMapper.findApprovalDocuments(
                listReq.getStartDate(),
                listReq.getEndDate(),
                listReq.getDegree(),
                statusFilter,
                searchKeyword,
                searchFields,
                listReq.getOffset(),
                size,
                orderBy
        );

        log.debug("승인 문서 목록 조회 - page={}, size={}, totalCount={}", page, size, totalCount);

        return PageRes.of(contents, page, size, totalCount);
    }

    /**
     * 결재 대상자 전체 목록 조회.
     * - 활성(ACTIVE) 회원 전체
     * - 로그인 사용자(본인)·해당 문서 업로드 담당자 제외
     */
    @Transactional(readOnly = true)
    public List<ApprovalApproverCandidateRes> getApproverCandidates(Long documentId) {
        ApprovalDocumentDetailRow document = findApprovalDocumentOrThrow(documentId);
        Long currentMemberId = requireCurrentMemberId();

        // 본인과 업로드 담당자는 결재 대상에서 제외
        Set<Long> excludeMemberIds = new HashSet<>();
        excludeMemberIds.add(currentMemberId);
        if (document.getUploaderId() != null) {
            excludeMemberIds.add(document.getUploaderId());
        }

        List<ApprovalApproverCandidateRes> candidates = approvalMapper.findAllApproverCandidates(
                new ArrayList<>(excludeMemberIds)
        );

        log.debug("결재 대상자 목록 조회 - documentId={}, count={}", documentId, candidates.size());

        return candidates;
    }

    /**
     * 승인 문서 상세 조회.
     */
    @Transactional(readOnly = true)
    public ApprovalDocumentDetailRes getApprovalDocumentDetail(Long id) {
        ApprovalDocumentDetailRow row = approvalMapper.findApprovalDocumentById(id);
        if (row == null) {
            throw new CommonExceptions(DATA_NOT_FOUND, " [승인 문서]");
        }

        List<ApprovalOutOfRangeRuleRes> outOfRangeRules = approvalMapper
                .findOutOfRangeRulesByProgressStatusId(id)
                .stream()
                .map(this::toOutOfRangeRuleRes)
                .toList();

        Long currentMemberId = resolveCurrentMemberId();
        ApprovalViewerType viewerType = resolveViewerType(
                currentMemberId,
                row.getApproverId(),
                row.getUploaderId()
        );

        log.debug("승인 문서 상세 조회 - id={}, viewerType={}", id, viewerType);

        return ApprovalDocumentDetailRes.builder()
                .id(row.getId())
                .degree(parseDegree(row.getDegree()))
                .billOfLandingNumber(row.getBillOfLandingNumber())
                .invoiceNo(row.getInvoiceNo())
                .isEmergency(Boolean.TRUE.equals(row.getIsEmergency()))
                .requestDate(row.getRequestDate())
                .status(parseStatus(row.getStatus()))
                .uploaderName(row.getUploaderName())
                .approver(toApproverRes(row))
                .totalRuleCount(row.getTotalRuleCount())
                .outOfRangeRuleCount(row.getOutOfRangeRuleCount())
                .outOfRangeRules(outOfRangeRules)
                .viewerType(viewerType)
                .build();
    }

    /**
     * 승인 요청 (업로드 담당자).
     * - 업로드 담당자 본인 여부 검증
     * - 이탈 Rule별 사유 저장
     * - 결재자 지정 (본인 제외)
     * - 긴급 시 결재자에게 메일 발송
     * - 결재자 직책이 팀장/본부장이면 critical_request_log 기록
     */
    @Transactional
    public void requestApproval(Long id, ApprovalRequestReq req) {
        notificationService.beginDeferredNotifications();
        ApprovalDocumentDetailRow row = findApprovalDocumentOrThrow(id);
        Long currentMemberId = requireCurrentMemberId();

        // 업로드 담당자만 승인 요청 가능
        if (!Objects.equals(currentMemberId, row.getUploaderId())) {
            log.warn("승인 요청 권한 없음 - id={}, memberId={}, uploaderId={}",
                    id, currentMemberId, row.getUploaderId());
            throw new CommonExceptions(ACCESS_DENIED, " [업로드 담당자만 승인 요청할 수 있습니다.]");
        }

        WorkProgressStatus currentStatus = parseStatus(row.getStatus());
        if (currentStatus != WorkProgressStatus.WAITING) {
            log.warn("승인 요청 상태 불일치 - id={}, status={}", id, currentStatus);
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [승인 요청은 대기 상태에서만 가능합니다.]");
        }

        Long approverMemberId = req.getApproverMemberId();
        if (Objects.equals(currentMemberId, approverMemberId)) {
            throw new CommonExceptions(INVALID_PARAMETER, " [본인은 결재자로 지정할 수 없습니다.]");
        }

        ApprovalMemberContactRow approverContact = approvalMapper.findActiveMemberContactById(approverMemberId);
        if (approverContact == null) {
            throw new CommonExceptions(DATA_NOT_FOUND, " [결재자]");
        }

        // 이탈 Rule 사유 검증 및 저장
        List<Long> outOfRangeRulePks = approvalMapper.findOutOfRangeRulePksByProgressStatusId(id);
        validateAndUpdateOutOfRangeReasons(id, outOfRangeRulePks, req.getOutOfRangeRuleReasons());

        boolean isEmergency = Boolean.TRUE.equals(req.getIsEmergency());
        LocalDate requestDate = LocalDate.now();

        int updated = approvalMapper.updateProgressStatusForApprovalRequest(
                id,
                approverMemberId,
                isEmergency,
                requestDate,
                WorkProgressStatus.REQUEST
        );
        if (updated == 0) {
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [승인 요청 처리에 실패했습니다.]");
        }

        log.info("승인 요청 완료 - id={}, approverId={}, isEmergency={}", id, approverMemberId, isEmergency);

        saveCriticalRequestLogIfNeeded(
                id,
                row,
                currentMemberId,
                approverMemberId,
                approverContact,
                isEmergency,
                requestDate,
                currentStatus
        );

        // 긴급 건이면 결재자에게 알림 메일 발송
        if (isEmergency) {
            approvalEmergencyEmailNotifier.sendEmergencyNotification(
                    approverContact.getName(),
                    approverContact.getEmail(),
                    row.getUploaderName(),
                    row.getBillOfLandingNumber(),
                    id
            );
        }

        // 결재 담당자에게 승인 필요 알림 발송
        Notification notification = Notification.builder()
                .progressStatusId(id)
                .receiverId(req.getApproverMemberId())
                .senderId(currentMemberId)
                .type(NotificationType.NEED_APPROVE)
                .build();

        notificationService.createNotification(req.getApproverMemberId(), notification);
    }

    /**
     * 긴급건 요청 (업로드 담당자).
     * - REQUEST 상태에서만 가능
     * - 결재자·상태·요청일은 유지하고 is_emergency만 지정
     * - 결재자에게 긴급 메일·승인 필요 알림 발송 및 critical_request_log 기록
     */
    @Transactional
    public void requestEmergency(Long id) {
        ApprovalDocumentDetailRow row = findApprovalDocumentOrThrow(id);
        Long currentMemberId = requireCurrentMemberId();

        if (!Objects.equals(currentMemberId, row.getUploaderId())) {
            log.warn("긴급건 요청 권한 없음 - id={}, memberId={}, uploaderId={}",
                    id, currentMemberId, row.getUploaderId());
            throw new CommonExceptions(ACCESS_DENIED, " [업로드 담당자만 긴급건 요청할 수 있습니다.]");
        }

        WorkProgressStatus currentStatus = parseStatus(row.getStatus());
        if (currentStatus != WorkProgressStatus.REQUEST) {
            log.warn("긴급건 요청 상태 불일치 - id={}, status={}", id, currentStatus);
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [긴급건 요청은 승인 요청 상태에서만 가능합니다.]");
        }

        if (Boolean.TRUE.equals(row.getIsEmergency())) {
            throw new CommonExceptions(DUPLICATE_OPERATION, " [이미 긴급건으로 지정된 문서입니다.]");
        }

        Long approverMemberId = row.getApproverId();
        if (approverMemberId == null) {
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [결재자가 지정되지 않은 문서입니다.]");
        }

        ApprovalMemberContactRow approverContact = approvalMapper.findActiveMemberContactById(approverMemberId);
        if (approverContact == null) {
            throw new CommonExceptions(DATA_NOT_FOUND, " [결재자]");
        }

        int updated = approvalMapper.updateProgressStatusForEmergency(id);
        if (updated == 0) {
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [긴급건 요청 처리에 실패했습니다.]");
        }

        LocalDate requestDate = row.getRequestDate() != null ? row.getRequestDate() : LocalDate.now();

        log.info("긴급건 요청 완료 - id={}, approverId={}", id, approverMemberId);

        saveCriticalRequestLogIfNeeded(
                id,
                row,
                currentMemberId,
                approverMemberId,
                approverContact,
                true,
                requestDate,
                currentStatus
        );

        approvalEmergencyEmailNotifier.sendEmergencyNotification(
                approverContact.getName(),
                approverContact.getEmail(),
                row.getUploaderName(),
                row.getBillOfLandingNumber(),
                id
        );

        // 결재 담당자에게 승인 필요 알림 발송
        Notification notification = Notification.builder()
                .progressStatusId(id)
                .receiverId(approverMemberId)
                .senderId(currentMemberId)
                .type(NotificationType.NEED_APPROVE)
                .build();
        notificationService.createNotification(approverMemberId, notification);
    }

    /**
     * 승인 처리 (결재자).
     * - 결재자 본인 여부 검증 후 승인 완료 처리
     */
    @Transactional
    public void approveDocument(Long id) {
        ApprovalDocumentDetailRow row = findApprovalDocumentOrThrow(id);
        Long currentMemberId = requireCurrentMemberId();

        // 지정된 결재자만 승인 가능
        if (!Objects.equals(currentMemberId, row.getApproverId())) {
            log.warn("승인 처리 권한 없음 - id={}, memberId={}, approverId={}",
                    id, currentMemberId, row.getApproverId());
            throw new CommonExceptions(ACCESS_DENIED, " [지정된 결재자만 승인할 수 있습니다.]");
        }

        WorkProgressStatus currentStatus = parseStatus(row.getStatus());
        if (currentStatus == WorkProgressStatus.COMPLETE) {
            throw new CommonExceptions(DUPLICATE_OPERATION, " [이미 승인 완료된 문서입니다.]");
        }
        if (currentStatus != WorkProgressStatus.REQUEST) {
            log.warn("승인 처리 상태 불일치 - id={}, status={}", id, currentStatus);
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [승인 요청 상태의 문서만 승인할 수 있습니다.]");
        }

        int updated = approvalMapper.updateProgressStatusForApprovalComplete(id, WorkProgressStatus.COMPLETE);
        if (updated == 0) {
            throw new CommonExceptions(STATE_NOT_ALLOWED, " [승인 처리에 실패했습니다.]");
        }

        // 승인 완료 후 최종 결과지 엑셀 생성·저장소 저장·final_result 등록
        finalResultExcelService.createAndStore(row, currentMemberId);

        log.info("승인 처리 완료 - id={}, approverId={}", id, currentMemberId);
    }

    private void saveCriticalRequestLogIfNeeded(
            Long progressStatusId,
            ApprovalDocumentDetailRow document,
            Long requesterMemberId,
            Long approverMemberId,
            ApprovalMemberContactRow approverContact,
            boolean isEmergency,
            LocalDate requestDate,
            WorkProgressStatus statusBefore
    ) {
        CriticalRequestLog criticalRequestLog = CriticalRequestLog.builder()
                .progressStatusId(progressStatusId)
                .invoiceNo(document.getInvoiceNo())
                .billOfLandingNumber(document.getBillOfLandingNumber())
                .companyId(document.getCompanyId())
                .companyName(document.getCompanyName())
                .requesterMemberId(requesterMemberId)
                .requesterName(document.getUploaderName())
                .approverMemberId(approverMemberId)
                .approverName(approverContact.getName())
                .approverPositionId(approverContact.getPositionId())
                .approverPositionName(approverContact.getPositionName())
                .approverDepartmentName(approverContact.getDepartmentName())
                .requestDate(requestDate)
                .isEmergency(isEmergency)
                .statusBefore(statusBefore.name())
                .statusAfter(WorkProgressStatus.REQUEST.name())
                .build();

        criticalRequestLogMapper.insertCriticalRequestLog(criticalRequestLog);

        log.info(
                "승인 요청 로그 저장 - progressStatusId={}, approverId={}, position={}",
                progressStatusId,
                approverMemberId,
                approverContact.getPositionName()
        );
    }

    private ApprovalDocumentDetailRow findApprovalDocumentOrThrow(Long id) {
        ApprovalDocumentDetailRow row = approvalMapper.findApprovalDocumentById(id);
        if (row == null) {
            throw new CommonExceptions(DATA_NOT_FOUND, " [승인 문서]");
        }
        return row;
    }

    /**
     * 이탈 Rule 사유 저장 (입력된 항목만 반영, 사유는 선택).
     */
    private void validateAndUpdateOutOfRangeReasons(
            Long progressStatusId,
            List<Long> outOfRangeRulePks,
            List<ApprovalOutOfRangeRuleReasonReq> requestedReasons
    ) {
        if (requestedReasons == null || requestedReasons.isEmpty()) {
            return;
        }

        Set<Long> outOfRangeRulePkSet = new HashSet<>(outOfRangeRulePks);
        Long currentMemberId = requireCurrentMemberId();

        for (ApprovalOutOfRangeRuleReasonReq item : requestedReasons) {
            if (item.getRuleId() == null) {
                throw new CommonExceptions(INVALID_PARAMETER, " [ruleId는 필수입니다.]");
            }
            if (!outOfRangeRulePkSet.contains(item.getRuleId())) {
                throw new CommonExceptions(INVALID_PARAMETER, " [유효하지 않은 Rule입니다.]");
            }

            String trimmedReason = item.getReason() != null ? item.getReason().trim() : "";
            String reasonToSave = trimmedReason.isEmpty() ? null : trimmedReason;

            int updated = approvalMapper.updateOutOfRangeRuleReason(
                    progressStatusId,
                    item.getRuleId(),
                    reasonToSave
            );
            if (updated == 0) {
                log.warn("이탈 Rule 사유 저장 실패 - progressStatusId={}, ruleId={}",
                        progressStatusId, item.getRuleId());
                throw new CommonExceptions(INVALID_PARAMETER, " [유효하지 않은 Rule입니다.]");
            }

            if (reasonToSave != null) {
                int inserted = approvalMapper.insertOutOfRangeReasonDecisionLog(
                        progressStatusId,
                        item.getRuleId(),
                        reasonToSave,
                        currentMemberId
                );
                if (inserted == 0) {
                    log.warn("decision_log 저장 실패 - progressStatusId={}, ruleId={}",
                            progressStatusId, item.getRuleId());
                    throw new CommonExceptions(INVALID_PARAMETER, " [사유 로그 저장에 실패했습니다.]");
                }
            }
        }
    }

    private Long requireCurrentMemberId() {
        Long memberId = resolveCurrentMemberId();
        if (memberId == null) {
            throw new CommonExceptions(ACCESS_DENIED);
        }
        return memberId;
    }

    private ApprovalOutOfRangeRuleRes toOutOfRangeRuleRes(ApprovalOutOfRangeRuleRow row) {
        return ApprovalOutOfRangeRuleRes.builder()
                .reason(row.getReason())
                .rule(ApprovalRuleDetailRes.builder()
                        .id(row.getRulePk())
                        .ruleId(row.getRuleId())
                        .condition(row.getCondition())
                        .riskScore(row.getRiskScore())
                        .weight(row.getWeight())
                        .detail(row.getDetail())
                        .purpose(row.getPurpose())
                        .build())
                .build();
    }

    /**
     * 결재자가 지정되지 않은 경우(WAITING 등) null 반환.
     */
    private ApprovalMemberRes toApproverRes(ApprovalDocumentDetailRow row) {
        if (row.getApproverId() == null) {
            return null;
        }
        return ApprovalMemberRes.builder()
                .id(row.getApproverId())
                .name(row.getApproverName())
                .position(row.getApproverPosition())
                .build();
    }

    /**
     * 결재자 우선, 그다음 업로드 담당자로 현재 사용자 역할을 판별한다.
     */
    private ApprovalViewerType resolveViewerType(Long currentMemberId, Long approverId, Long uploaderId) {
        if (currentMemberId == null) {
            return ApprovalViewerType.NONE;
        }
        if (Objects.equals(currentMemberId, approverId)) {
            return ApprovalViewerType.APPROVER;
        }
        if (Objects.equals(currentMemberId, uploaderId)) {
            return ApprovalViewerType.UPLOADER;
        }
        return ApprovalViewerType.NONE;
    }

    private ProgressDegree parseDegree(String degree) {
        if (degree == null || degree.isBlank()) {
            return null;
        }
        return ProgressDegree.valueOf(degree.trim());
    }

    private WorkProgressStatus parseStatus(String status) {
        if (status == null || status.isBlank()) {
            return null;
        }
        return WorkProgressStatus.valueOf(status.trim());
    }

    private Long resolveCurrentMemberId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof Member member) {
            return member.getId();
        }
        return null;
    }

    /**
     * AUTO 등 승인 목록에 해당하지 않는 상태 필터는 무시한다.
     */
    private WorkProgressStatus resolveStatusFilter(WorkProgressStatus status) {
        if (status == null || !ALLOWED_STATUSES.contains(status)) {
            return null;
        }
        return status;
    }

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (searchKeyword == null || searchKeyword.isBlank()) {
            return null;
        }
        return searchKeyword.trim();
    }
}
