package com.hanahearing.customer.listeningrecord.dto.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardCommon;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 고객 상세 중앙 통합 카드 — 청취기록(EMA) 회차 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ListeningRecordCardData implements CustomerMiddleCardCommon {

	@Schema(description = "EMA 회차 ID")
	private Long emaRoundId;

	@Schema(description = "EMA 기록 ID")
	private Long emaId;

	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "고객명")
	private String customerName;

	@Schema(description = "기록 일자")
	private LocalDate emaDate;

	@Schema(description = "회차 순서(0=연습, 1~4=실기록)")
	private Integer dailySequence;

	@Schema(description = "회차 라벨(연습, 1차 등)")
	private String label;

	@Schema(description = "시작 일시")
	private LocalDateTime startAt;

	@Schema(description = "완료 일시")
	private LocalDateTime endAt;

	@Schema(description = "상태 코드(C=완료, A=중단)")
	private String status;

	@Schema(description = "상태명")
	private String statusName;

	@Schema(description = "객관식(설문) 응답 존재 여부")
	private Boolean hasSurveyAnswers;

	@Schema(description = "자유기술 텍스트 존재 여부")
	private Boolean hasComment;

	@Schema(description = "객관식 음성 파일 존재 여부")
	private Boolean hasRecordFile;

	@Schema(description = "자유기술 음성 파일 존재 여부")
	private Boolean hasCommentRecordFile;

	@Schema(description = "카드 타입")
	@JsonProperty("dataType")
	private final String dataType = "listeningRecord";

	@Override
	@JsonProperty("createdDateForSort")
	public LocalDateTime getDateForSort() {
		if (endAt != null) {
			return endAt;
		}
		return startAt;
	}
}
