package com.healingsam.angeljournal.user.statistics.common.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * 병원 이송/조치 타입 Enum
 * treatment_log.treat_cd 필터링을 위한 코드 정의
 */
@Schema(description = "이송/조치 타입")
@Getter
@RequiredArgsConstructor
public enum TransferType {
    HOSPITALIZATION("G", "병원이송", "높은 수준의 의료기관 이송 필요"),
    FOLLOW_UP("F", "건강상담", "건강상담");

    /**
     * treatment_log.treat_cd에 저장된 코드
     * LIKE '%code%' 형태로 필터링 됨
     */
    @Schema(description = "치료 코드", example = "G")
    private final String code;

    /**
     * 사용자 친화적 레이블
     */
    @Schema(description = "레이블", example = "병원이송")
    private final String label;

    /**
     * 설명
     */
    @Schema(description = "설명")
    private final String description;

    /**
     * 코드로 Enum 조회
     */
    @JsonValue
    public String getCode() {
        return this.code;
    }

    /**
     * API 요청에서 code 값으로 역직렬화 (JSON/Query Param 모두 지원)
     * API 요청:
     * - ?transferType=G (Query Parameter)
     * - {"transferType": "G"} (JSON Body)
     *
     * @param code 치료 코드 (G/F)
     * @return TransferType enum (기본값: HOSPITALIZATION)
     */
    @JsonCreator
    public static TransferType fromCode(String code) {
        if (code == null) return HOSPITALIZATION;  // 기본값
        for (TransferType type : TransferType.values()) {
            if (type.code.equals(code)) {
                return type;
            }
        }
        return HOSPITALIZATION;  // 기본값
    }
}
