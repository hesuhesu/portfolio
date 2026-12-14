package com.hanahearing_mobile.ema.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 일별 기록 현황 조회 결과")
public class EmaDailyResponse {

    @Schema(description = "조회 날짜", example = "2026-06-24")
    private LocalDate emaDate;

    @Schema(description = "차수별 기록 목록")
    private List<RoundStatusDto> rounds;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    @Schema(description = "차수별 기록 상태")
    public static class RoundStatusDto {

        @Schema(description = "일일 회차 순서 (1~4)")
        private Integer dailySequence;

        @Schema(description = "수신 시간")
        private LocalDateTime sendTime;

        @Schema(description = "시작 시간")
        private LocalDateTime startAt;

        @Schema(description = "완료 시간")
        private LocalDateTime endAt;

        @Schema(description = "기록 상태 코드", example = "C", allowableValues = {"U", "A", "C"})
        private String status;

        @Schema(description = "기록 상태명", example = "완료")
        private String statusName;
    }
}
