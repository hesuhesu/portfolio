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
@Schema(description = "EMA 차수별 상세 기록 조회 결과")
public class EmaRoundDetailResponse {

    @Schema(description = "EMA 기록 ID")
    private Long emaId;

    @Schema(description = "일일 회차 순서 (1~4)")
    private Integer dailySequence;

    @Schema(description = "EMA 기록일")
    private LocalDate emaDate;

    @Schema(description = "수신 시간")
    private LocalDateTime sendTime;

    @Schema(description = "시작 시간")
    private LocalDateTime startAt;

    @Schema(description = "완료 시간")
    private LocalDateTime endAt;

    @Schema(description = "응답 요약 목록")
    private List<EmaSummaryResponse.AnswerSummaryDto> answers;
}
