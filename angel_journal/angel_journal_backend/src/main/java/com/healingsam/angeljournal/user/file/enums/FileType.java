package com.healingsam.angeljournal.user.file.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum FileType {

    IMAGE("이미지", "image"),
    SIGN("서명", "sign"),
    PDF("PDF", "pdf");

    private final String kor;
    private final String eng;
}
