package com.hanahearing_mobile.ema.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** EMA 설문 시작 응답 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StartSurveyResponse {

	private Integer dailySequence;
}
