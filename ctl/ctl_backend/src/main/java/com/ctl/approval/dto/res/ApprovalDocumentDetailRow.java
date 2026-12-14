package com.ctl.approval.dto.res;

import lombok.Getter;
import lombok.Setter;

/**
 * 승인 문서 상세 조회용 내부 매핑 DTO (MyBatis).
 */
@Getter
@Setter
public class ApprovalDocumentDetailRow {

    private Long id;
    private Boolean isEmergency;
    private String invoiceNo;
    private Long companyId;
    private String companyName;
    private String degree;
    private String status;
    private String billOfLandingNumber;
    private java.time.LocalDate requestDate;
    private String uploaderName;
    private Long approverId;
    private Long uploaderId;
    private String approverName;
    private String approverPosition;
    private Integer totalRuleCount;
    private Integer outOfRangeRuleCount;
}
