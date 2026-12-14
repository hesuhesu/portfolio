package com.ctl.approval.mapper;

import com.ctl.approval.dto.res.ApprovalApproverCandidateRes;
import com.ctl.approval.dto.res.ApprovalDocumentDetailRow;
import com.ctl.approval.dto.res.ApprovalDocumentListItemRes;
import com.ctl.approval.dto.res.ApprovalMemberContactRow;
import com.ctl.approval.dto.res.ApprovalOutOfRangeRuleRow;
import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import com.ctl.common.search.ResolvedSearchField;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ApprovalMapper {

    int countApprovalDocuments(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("degree") ProgressDegree degree,
            @Param("status") WorkProgressStatus status,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<ApprovalDocumentListItemRes> findApprovalDocuments(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            @Param("degree") ProgressDegree degree,
            @Param("status") WorkProgressStatus status,
            @Param("searchKeyword") String searchKeyword,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("offset") int offset,
            @Param("size") int size,
            @Param("orderBy") String orderBy
    );

    ApprovalDocumentDetailRow findApprovalDocumentById(@Param("id") Long id);

    List<ApprovalOutOfRangeRuleRow> findOutOfRangeRulesByProgressStatusId(
            @Param("progressStatusId") Long progressStatusId
    );

    /** 이탈 Rule PK 목록 (승인 요청 사유 검증용) */
    List<Long> findOutOfRangeRulePksByProgressStatusId(
            @Param("progressStatusId") Long progressStatusId
    );

    /** 활성 회원 연락처 조회 (결재자 지정·긴급 메일용) */
    ApprovalMemberContactRow findActiveMemberContactById(@Param("memberId") Long memberId);

    /** 이탈 Rule 사유 저장 */
    int updateOutOfRangeRuleReason(
            @Param("progressStatusId") Long progressStatusId,
            @Param("ruleId") Long ruleId,
            @Param("reason") String reason
    );

    /** 이탈 Rule 사유 decision_log 저장 */
    int insertOutOfRangeReasonDecisionLog(
            @Param("progressStatusId") Long progressStatusId,
            @Param("ruleId") Long ruleId,
            @Param("reason") String reason,
            @Param("memberId") Long memberId
    );

    /** 승인 요청 시 progress_status 갱신 (결재자·긴급·상태·요청일) */
    int updateProgressStatusForApprovalRequest(
            @Param("id") Long id,
            @Param("approverId") Long approverId,
            @Param("isEmergency") boolean isEmergency,
            @Param("requestDate") LocalDate requestDate,
            @Param("status") WorkProgressStatus status
    );

    /** 승인 요청(REQUEST) 상태에서 긴급 지정 */
    int updateProgressStatusForEmergency(@Param("id") Long id);

    /** 승인 완료 시 progress_status 상태 갱신 */
    int updateProgressStatusForApprovalComplete(
            @Param("id") Long id,
            @Param("status") WorkProgressStatus status
    );

    /** 결재 대상자 전체 목록 (활성 회원, 제외 대상 memberId 목록 적용) */
    List<ApprovalApproverCandidateRes> findAllApproverCandidates(
            @Param("excludeMemberIds") List<Long> excludeMemberIds
    );
}
