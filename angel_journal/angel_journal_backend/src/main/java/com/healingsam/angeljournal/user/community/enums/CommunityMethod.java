package com.healingsam.angeljournal.user.community.enums;

import lombok.AllArgsConstructor;
import lombok.Getter;

/**
 * QNA 게시글의 사용방법(문의 유형) Enum
 */
@Getter
@AllArgsConstructor
public enum CommunityMethod {
    FEATURE_REQUEST("기능요청", "FEATURE_REQUEST"),
    ETC("기타", "ETC"),
    REJECT("반려", "REJECT");

    private final String description;
    private final String code;
}
