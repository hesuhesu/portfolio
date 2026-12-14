package com.ctl.approval.dto.res;

import lombok.Getter;
import lombok.Setter;

/**
 * 승인 긴급 메일 발송용 회원 연락처 (MyBatis 내부 매핑).
 */
@Getter
@Setter
public class ApprovalMemberContactRow {

    private String name;
    private String email;
    private Long positionId;
    private String positionName;
    private String departmentName;
}
