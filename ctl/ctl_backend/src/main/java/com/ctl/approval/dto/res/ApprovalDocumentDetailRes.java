package com.ctl.approval.dto.res;

import com.ctl.approval.dto.enums.ApprovalViewerType;
import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.entity.enums.WorkProgressStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 승인 문서 상세 응답.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApprovalDocumentDetailRes {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "위험도 등급 (D0, D1, D2, D3)")
    private ProgressDegree degree;

    @Schema(description = "B/L No.")
    private String billOfLandingNumber;

    @Schema(description = "Invoice No.")
    private String invoiceNo;

    @Schema(description = "긴급 여부")
    private Boolean isEmergency;

    @Schema(description = "승인 요청일")
    private LocalDate requestDate;

    @Schema(description = "상태 (WAITING: 대기, REQUEST: 승인 요청, COMPLETE: 승인 완료)")
    private WorkProgressStatus status;

    @Schema(description = "업로드 담당자 이름")
    private String uploaderName;

    @Schema(description = "결재자 정보 (미지정 시 null)")
    private ApprovalMemberRes approver;

    @Schema(description = "연결된 전체 Rule 건수")
    private Integer totalRuleCount;

    @Schema(description = "이탈 Rule(OUT_OF_RANGE) 건수")
    private Integer outOfRangeRuleCount;

    @Schema(description = "이탈 Rule 목록")
    private List<ApprovalOutOfRangeRuleRes> outOfRangeRules;

    @Schema(description = "현재 로그인 사용자 역할 (APPROVER: 결재자, UPLOADER: 업로드 담당자, NONE: 해당 없음)")
    private ApprovalViewerType viewerType;
}
