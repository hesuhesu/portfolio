package com.healingsam.angeljournal.common.converter;

import com.healingsam.angeljournal.user.statistics.common.enums.TransferType;
import org.springframework.core.convert.converter.Converter;
import org.springframework.stereotype.Component;

/**
 * Spring Converter for TransferType enum
 * Supports both code values (G, F) and enum names (HOSPITALIZATION, FOLLOW_UP)
 *
 * 사용 예시:
 * - Query Parameter: ?transferType=G → TransferType.HOSPITALIZATION
 * - Query Parameter: ?transferType=HOSPITALIZATION → TransferType.HOSPITALIZATION
 * - JSON Body: {"transferType": "G"} (uses @JsonCreator in TransferType enum)
 *
 * @author Claude (Code Generation)
 * @since 2025-12-02
 */
@Component
public class StringToTransferTypeConverter implements Converter<String, TransferType> {

    /**
     * Convert string value to TransferType enum
     *
     * 변환 순서:
     * 1. 코드 값으로 매칭 (G, F)
     * 2. Enum 이름으로 매칭 (HOSPITALIZATION, FOLLOW_UP)
     * 3. 기본값: HOSPITALIZATION
     *
     * @param source 변환할 문자열 (null이거나 비어있으면 기본값 반환)
     * @return TransferType enum 값
     */
    @Override
    public TransferType convert(String source) {
        if (source == null || source.isBlank()) {
            return TransferType.HOSPITALIZATION;  // 기본값
        }

        String trimmed = source.trim();

        // 1단계: 코드 값으로 먼저 시도 (G, F)
        for (TransferType type : TransferType.values()) {
            if (type.getCode().equalsIgnoreCase(trimmed)) {
                return type;
            }
        }

        // 2단계: Enum 이름으로 시도 (HOSPITALIZATION, FOLLOW_UP)
        try {
            return TransferType.valueOf(trimmed.toUpperCase());
        } catch (IllegalArgumentException e) {
            return TransferType.HOSPITALIZATION;  // 유효하지 않은 값은 기본값
        }
    }
}
