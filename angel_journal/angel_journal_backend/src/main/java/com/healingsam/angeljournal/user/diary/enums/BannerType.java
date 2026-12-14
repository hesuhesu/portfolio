package com.healingsam.angeljournal.user.diary.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum BannerType {
    A("배너1"), B("배너2"), A_NAME("배너1제목"), B_NAME("배너2제목") ;

    private final String description;
}
