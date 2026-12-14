package com.ctl.common.entity.enums;

import com.ctl.common.exception.CommonExceptions;
import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import java.util.Arrays;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

/**
 * 템플릿 문서유형.
 * DB·API 모두 표시명(B/L, INV, P/L)으로 저장·주고받는다.
 */
@Getter
@RequiredArgsConstructor
public enum TemplateDocumentType {

    BL("B/L"),
    INV("INV"),
    PL("P/L");

    private final String desc;

    /** API JSON 직렬화 값 */
    @JsonValue
    public String toJson() {
        return desc;
    }

    /**
     * API 요청·레거시 코드(BL, PL) 모두 enum으로 변환한다.
     */
    @JsonCreator
    public static TemplateDocumentType fromValue(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }

        String trimmed = value.trim();
        return Arrays.stream(values())
                .filter(type -> type.desc.equalsIgnoreCase(trimmed)
                        || type.name().equalsIgnoreCase(trimmed))
                .findFirst()
                .orElseThrow(() -> new CommonExceptions(
                        "지원하지 않는 템플릿 문서유형입니다: " + value, HttpStatus.BAD_REQUEST
                ));
        }
    }
