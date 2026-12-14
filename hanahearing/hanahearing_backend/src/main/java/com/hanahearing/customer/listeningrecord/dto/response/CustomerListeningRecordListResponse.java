package com.hanahearing.customer.listeningrecord.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 고객 청취기록 목록 응답 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerListeningRecordListResponse {

	@Schema(description = "모바일 앱코드 보유 여부")
	private boolean hasAppCode;

	@Schema(description = "연습 완료 시각(mo_app_code.tutorial_ema_completed_at)")
	private LocalDateTime tutorialEmaCompletedAt;

	@Schema(description = "연습(0차) 기록 — 요약용 최신 1건")
	private RoundResponse practice;

	@Schema(description = "연습(0차) 기록 목록 — 조회 기간 내 전체")
	private List<RoundResponse> practiceRounds;

	@Schema(description = "일별 기록 목록(최신순)")
	private List<DayResponse> days;

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class DayResponse {

		@Schema(description = "기록 일자")
		private LocalDate emaDate;

		@Schema(description = "완료 회차 수(1~4차)")
		private int completedCount;

		@Schema(description = "회차별 상태(연습 제외 1~4차)")
		private List<RoundResponse> rounds;
	}

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class RoundResponse {

		@Schema(description = "회차 ID")
		private Long emaRoundId;

		@Schema(description = "회차 순서(0=연습, 1~4=실기록)")
		private Integer dailySequence;

		@Schema(description = "회차 라벨")
		private String label;

		@Schema(description = "기록 일자")
		private LocalDate emaDate;

		@Schema(description = "수신 시간")
		private LocalDateTime sendTime;

		@Schema(description = "시작 시간")
		private LocalDateTime startAt;

		@Schema(description = "완료 시간")
		private LocalDateTime endAt;

		@Schema(description = "상태 코드", allowableValues = {"U", "A", "C"})
		private String status;

		@Schema(description = "상태명")
		private String statusName;
	}
}
