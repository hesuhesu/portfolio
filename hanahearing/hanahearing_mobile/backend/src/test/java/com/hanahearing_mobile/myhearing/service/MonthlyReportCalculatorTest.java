package com.hanahearing_mobile.myhearing.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing_mobile.myhearing.dto.response.EmaMonthlyReportRoundRow;
import com.hanahearing_mobile.myhearing.dto.response.EmaMonthlyReportY3Row;
import com.hanahearing_mobile.myhearing.dto.response.MonthlyReportResponse;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class MonthlyReportCalculatorTest {

	private static final YearMonth MARCH = YearMonth.of(2026, 3);

	@Test
	@DisplayName("착용률·만족도·월간 말소리 이해 집계")
	void calculate_monthlyMetrics() {
		List<EmaMonthlyReportRoundRow> current =
				List.of(
						round(1L, 1, LocalDate.of(2026, 3, 1), 101L, 201L, 303L, 402L, 704L, 803L),
						round(2L, 2, LocalDate.of(2026, 3, 1), 102L, null, null, null, null, null),
						round(3L, 3, LocalDate.of(2026, 3, 2), 101L, 204L, 305L, 405L, 702L, 802L));
		List<EmaMonthlyReportRoundRow> previous =
				List.of(
						round(4L, 1, LocalDate.of(2026, 2, 10), 101L, 201L, 303L, 401L, 703L, 804L));
		List<EmaMonthlyReportY3Row> y3 =
				List.of(y3(3L, 904L), y3(3L, 905L), y3(1L, 904L));

		MonthlyReportResponse result =
				MonthlyReportCalculator.calculate(MARCH, current, y3, previous);

		assertThat(result.getAdaptationSummary().getTotalRecords()).isEqualTo(3);
		assertThat(result.getAdaptationSummary().getWearingRecords()).isEqualTo(2);
		assertThat(result.getAdaptationSummary().getWearingRatePercent()).isEqualTo(67);
		assertThat(result.getAdaptationSummary().getSatisfactionAvg()).isEqualTo(3.0);
		assertThat(result.getAdaptationSummary().getUnderstandingAvg()).isEqualTo(3.0);
		assertThat(result.getAdaptationSummary().getEffortAvg()).isEqualTo(2.5);
		assertThat(result.getSpeechUnderstanding().getGeneral().getPercent()).isEqualTo(40);
		assertThat(result.getEnvironmentSatisfaction()).isNotEmpty();
		assertThat(result.getDiscomfortTop().getFirst().getLabel()).isEqualTo("울림/반향");
		assertThat(result.getBadges()).hasSize(4);
	}

	@Test
	@DisplayName("기록 없음 — 빈 리포트 안내")
	void calculate_emptyMonth() {
		MonthlyReportResponse result =
				MonthlyReportCalculator.calculate(MARCH, List.of(), List.of(), List.of());

		assertThat(result.getAdaptationSummary().getTotalRecords()).isZero();
		assertThat(result.getInsights()).hasSize(1);
		assertThat(result.getBestAchievement()).isNull();
	}

	@Test
	@DisplayName("Q1 누락·착용 분기 응답만 있어도 착용 집계")
	void calculate_wearingInferredFromBranchAnswers() {
		List<EmaMonthlyReportRoundRow> current =
				List.of(
						round(
								1L,
								2,
								LocalDate.of(2026, 7, 6),
								null,
								201L,
								303L,
								402L,
								704L,
								803L));

		MonthlyReportResponse result =
				MonthlyReportCalculator.calculate(
						YearMonth.of(2026, 7), current, List.of(), List.of());

		assertThat(result.getAdaptationSummary().getTotalRecords()).isEqualTo(1);
		assertThat(result.getAdaptationSummary().getWearingRecords()).isEqualTo(1);
		assertThat(result.getAdaptationSummary().getWearingRatePercent()).isEqualTo(100);
		assertThat(result.getAdaptationSummary().getSatisfactionAvg()).isEqualTo(4.0);
	}

	@Test
	@DisplayName("활동별 말소리 이해도 — Q3 × Y1 집계")
	void calculate_activityMetricsUseY1Score() {
		List<EmaMonthlyReportRoundRow> current =
				List.of(
						round(1L, 1, LocalDate.of(2026, 7, 1), 101L, 201L, 303L, 402L, 704L, 801L),
						round(2L, 2, LocalDate.of(2026, 7, 2), 101L, 202L, 305L, 403L, 702L, 805L));

		MonthlyReportResponse result =
				MonthlyReportCalculator.calculate(
						YearMonth.of(2026, 7), current, List.of(), List.of());

		assertThat(result.getActivityUnderstanding()).isNotEmpty();
		// 303·305 각 Y1=4·2 → 1:1 대화(303)가 4.0으로 상위
		assertThat(result.getActivityUnderstanding().getFirst().getScore()).isEqualTo(4.0);
		assertThat(result.getActivityUnderstanding().getFirst().getLabel()).contains("1:1");
	}

	@Test
	@DisplayName("한글 척도 라벨 — Q2+Y1·Q3+Y1 환경/활동 집계")
	void calculate_koreanScaleLabels() {
		EmaMonthlyReportRoundRow row = round(
				10L,
				2,
				LocalDate.of(2026, 7, 6),
				101L,
				202L,
				304L,
				404L,
				9991L,
				9993L);
		row.setQ2ItemText("식당/카페");
		row.setQ3ItemText("여러 명 대화");
		row.setY1ItemText("잘 들린다");
		row.setY2ItemText("보통이다");
		row.setY1ScaleOrdinal(4);
		row.setY2ScaleOrdinal(3);

		MonthlyReportResponse result =
				MonthlyReportCalculator.calculate(
						YearMonth.of(2026, 7), List.of(row), List.of(), List.of());

		assertThat(result.getEnvironmentSatisfaction()).hasSize(1);
		assertThat(result.getEnvironmentSatisfaction().getFirst().getLabel())
				.isEqualTo("식당/카페");
		assertThat(result.getEnvironmentSatisfaction().getFirst().getScore()).isEqualTo(4.0);
		assertThat(result.getActivityUnderstanding()).hasSize(1);
		assertThat(result.getActivityUnderstanding().getFirst().getScore()).isEqualTo(4.0);
	}

	@Test
	@DisplayName("비시드 Q2 ID·텍스트 라벨로 환경별 만족도 집계")
	void calculate_environmentMetricsWithDynamicLabels() {
		EmaMonthlyReportRoundRow row = round(
				10L,
				2,
				LocalDate.of(2026, 7, 6),
				101L,
				999L,
				303L,
				402L,
				704L,
				803L);
		row.setQ2ItemText("식당/카페");
		row.setY1ItemText("4");

		MonthlyReportResponse result =
				MonthlyReportCalculator.calculate(
						YearMonth.of(2026, 7), List.of(row), List.of(), List.of());

		assertThat(result.getEnvironmentSatisfaction()).hasSize(1);
		assertThat(result.getEnvironmentSatisfaction().getFirst().getLabel())
				.isEqualTo("식당/카페");
		assertThat(result.getTimeSlotWear().get(1).getWearingCount()).isEqualTo(1);
	}

	private static EmaMonthlyReportRoundRow round(
			long roundId,
			int dailySequence,
			LocalDate emaDate,
			Long q1,
			Long q2,
			Long q3,
			Long q4,
			Long y1,
			Long y2) {
		EmaMonthlyReportRoundRow row = new EmaMonthlyReportRoundRow();
		row.setEmaRoundId(roundId);
		row.setDailySequence(dailySequence);
		row.setEmaDate(emaDate);
		row.setQ1ItemId(q1);
		row.setQ2ItemId(q2);
		row.setQ3ItemId(q3);
		row.setQ4ItemId(q4);
		row.setY1ItemId(y1);
		row.setY2ItemId(y2);
		return row;
	}

	private static EmaMonthlyReportY3Row y3(long roundId, long itemId) {
		EmaMonthlyReportY3Row row = new EmaMonthlyReportY3Row();
		row.setEmaRoundId(roundId);
		row.setY3ItemId(itemId);
		return row;
	}
}
