package com.hanahearing_mobile.ema.dto.response;

import java.time.LocalDate;

/** Mapper resultType — 캘린더 월별 GROUP BY 조회 flat row */
public record EmaCalendarRow(
        LocalDate emaDate,
        int totalRounds,
        int completedRounds
) {}
