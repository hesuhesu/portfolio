package com.ctl.approval.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CriticalRequestLogListItemRes {

    @Schema(description = "로그 PK")
    private Long id;

    @Schema(description = "승인 요청 당시 progress_status.id")
    private Long progressStatusId;

    @Schema(description = "invoice no")
    private String invoiceNo;

    @Schema(description = "B/L no")
    private String billOfLandingNumber;

    @Schema(description = "업체 PK")
    private Long companyId;

    @Schema(description = "업체명")
    private String companyName;

    @Schema(description = "승인 요청자 member.id")
    private Long requesterMemberId;

    @Schema(description = "승인 요청자명")
    private String requesterName;

    @Schema(description = "결재자 member.id")
    private Long approverMemberId;

    @Schema(description = "결재자명")
    private String approverName;

    @Schema(description = "결재자 직책명")
    private String approverPositionName;

    @Schema(description = "결재자 부서명")
    private String approverDepartmentName;

    @Schema(description = "승인 요청일")
    private LocalDate requestDate;

    @Schema(description = "긴급 여부")
    private Boolean isEmergency;

    @Schema(description = "요청 직전 문서 상태")
    private String statusBefore;

    @Schema(description = "요청 직후 문서 상태")
    private String statusAfter;

    @Schema(description = "로그 적재 시각")
    private LocalDateTime createdAt;
}
