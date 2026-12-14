package com.healingsam.angeljournal.user.community.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum SearchType {
    ALL("제목+내용+댓글"),
    TITLE("제목"),
    CONTENT("내용"),
    REPLY("댓글"),
    TITLE_CONTENT("제목+내용");

    private final String description;
}
