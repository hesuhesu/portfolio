package com.healingsam.angeljournal.user.community.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum CommunityType {
    NOTICE("공지사항"), QNA("Q&A");

    private final String description;
}
