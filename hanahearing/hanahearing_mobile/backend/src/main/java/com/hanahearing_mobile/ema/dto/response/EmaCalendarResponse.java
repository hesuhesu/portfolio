package com.hanahearing_mobile.ema.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 월별 캘린더 조회 결과")
public class EmaCalendarResponse {

    @Schema(description = "조회 연월", example = "2026-06")
    private String yearMonth;

    @Schema(description = "일별 기록 상태 목록")
    private List<EmaDayStatusDto> days;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    @Schema(description = "일별 기록 상태")
    public static class EmaDayStatusDto {

        @Schema(description = "날짜", example = "2026-06-15")
        private LocalDate date;

        @Schema(description = "기록 상태 코드", example = "C", allowableValues = {"C", "P", "U"})
        private String status;

        @Schema(description = "기록 상태명", example = "기록 완료")
        private String statusName;

        @Schema(description = "완료 회차 수 (0~4)", example = "3")
        private int completedRounds;
    }
}
