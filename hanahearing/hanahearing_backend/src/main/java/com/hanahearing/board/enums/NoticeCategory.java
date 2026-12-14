package com.hanahearing.board.enums;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
@Schema(description = "공지 카테고리")
public enum NoticeCategory {
    TREND("최신동향"),
    ANOS_SYSTEM("ANOS시스템"),
    PRODUCT_EQUIPMENT("제품/장비"),
    MARKETING_BRANDING("마케팅/브랜딩"),
    CAPABILITY_ENHANCEMENT("역량강화"),
    HEAD_OFFICE_POLICY("본사 운영정책"),
    MANUFACTURER_POLICY("제조사 정책");

    private final String description;
}
