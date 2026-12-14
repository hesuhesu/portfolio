package com.hanahearing_mobile.ema.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "EMA 설문 응답 제출 결과")
public class SubmitSurveyResponse {

    @Schema(description = "EMA 기록 ID")
    private Long emaId;

    @Schema(description = "이번 차수 적립 포인트 (객관식 + 자유기술)")
    private long earnedPoints;

    @Schema(description = "누적 완료 보너스 적립 포인트 (미달성 시 0)")
    private long milestoneBonusPoints;
}
