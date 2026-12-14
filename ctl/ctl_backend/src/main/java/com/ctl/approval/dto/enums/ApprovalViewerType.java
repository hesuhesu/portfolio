package com.ctl.approval.dto.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * 승인 문서 상세 화면에서의 현재 로그인 사용자 역할.
 */
@Getter
@RequiredArgsConstructor
public enum ApprovalViewerType {

    APPROVER("결재자"),
    UPLOADER("업로드 담당자"),
    NONE("해당 없음");

    private final String desc;
}
