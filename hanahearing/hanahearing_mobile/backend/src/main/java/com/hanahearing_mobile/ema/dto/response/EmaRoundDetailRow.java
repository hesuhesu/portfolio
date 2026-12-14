package com.hanahearing_mobile.ema.dto.response;

import java.time.LocalDate;
import java.time.LocalDateTime;

/** Mapper resultType — 차수별 상세 기록 flat row */
public record EmaRoundDetailRow(
        Long emaId,
        Integer dailySequence,
        LocalDate emaDate,
        LocalDateTime sendTime,
        LocalDateTime startAt,
        LocalDateTime endAt,
        Long questionId,
        String questionCode,
        String questionText,
        Long itemId,
        String itemText
) {}
