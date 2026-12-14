package com.hanahearing.customer.listeningrecord.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 고객 청취기록 회차 상세(요약) 응답 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerListeningRecordRoundDetailResponse {

	@Schema(description = "EMA 기록 ID")
	private Long emaId;

	@Schema(description = "회차 순서(0=연습, 1~4=실기록)")
	private Integer dailySequence;

	@Schema(description = "기록 일자")
	private LocalDate emaDate;

	@Schema(description = "응답 요약")
	private List<AnswerSummaryResponse> answers;

	@Schema(description = "자유기술 텍스트")
	private String comment;

	@Schema(description = "객관식(설문 구간) 음성 URL")
	private String recordUrl;

	@Schema(description = "자유기술 음성 URL")
	private String commentRecordUrl;

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class AnswerSummaryResponse {

		private Long questionId;
		private String questionCode;
		private String questionText;
		private List<ItemSummaryResponse> selectedItems;
	}

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class ItemSummaryResponse {

		private Long itemId;
		private String text;
	}
}
