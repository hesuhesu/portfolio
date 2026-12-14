package com.hanahearing_mobile.ema.dto.response;

import java.time.LocalDate;

/** Mapper resultType용 내부 flat row — 질문 + 선택지 1:1 매핑 */
public record EmaSummaryRow(
        Long emaId,
        Integer dailySequence,
        LocalDate emaDate,
        Long questionId,
        String questionCode,
        String questionText,
        Long itemId,
        String itemText) {
}
