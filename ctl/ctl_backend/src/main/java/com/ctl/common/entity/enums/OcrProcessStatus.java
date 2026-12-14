package com.ctl.common.entity.enums;

import java.util.Arrays;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum OcrProcessStatus {

    PENDING(0, "OCR대기중"),
    COMPLETED(1, "OCR완료");

    private final int code;
    private final String desc;

    public static OcrProcessStatus fromCode(int code) {
        return Arrays.stream(values())
                .filter(status -> status.code == code)
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Unknown ocr status code: " + code));
    }
}
