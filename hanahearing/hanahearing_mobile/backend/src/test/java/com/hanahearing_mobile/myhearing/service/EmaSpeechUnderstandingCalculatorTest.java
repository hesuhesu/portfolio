package com.hanahearing_mobile.myhearing.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing_mobile.myhearing.dto.response.EmaSpeechRoundAnswerRow;
import com.hanahearing_mobile.myhearing.dto.response.SpeechUnderstandingResponse;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class EmaSpeechUnderstandingCalculatorTest {

	private static final LocalDate TODAY = LocalDate.of(2026, 3, 15);

	@Test
	@DisplayName("착용 Y1 + Q4 — 일반(1·3~5)/소음(2) % 및 직전 30일 대비 개선")
	void calculate_wearingY1ByNoiseBucket() {
		EmaSpeechRoundAnswerRow generalCurrent =
				row(TODAY.minusDays(1), 101L, 402L, 704L);
		EmaSpeechRoundAnswerRow noisyCurrent =
				row(TODAY.minusDays(2), 101L, 405L, 702L);
		EmaSpeechRoundAnswerRow generalPrevious =
				row(TODAY.minusDays(31), 101L, 401L, 703L);
		EmaSpeechRoundAnswerRow unworn =
				row(TODAY.minusDays(1), 102L, 401L, 705L);
		EmaSpeechRoundAnswerRow missingY1 =
				row(TODAY.minusDays(1), 101L, 401L, null);

		SpeechUnderstandingResponse result =
				EmaSpeechUnderstandingCalculator.calculate(
						List.of(
								generalCurrent,
								noisyCurrent,
								generalPrevious,
								unworn,
								missingY1),
						TODAY);

		assertThat(result.getGeneral().getPercent()).isEqualTo(40);
		assertThat(result.getGeneral().getRecordCount()).isEqualTo(1);
		assertThat(result.getGeneral().getImprovementPercent()).isEqualTo(-20);

		assertThat(result.getNoisy().getPercent()).isEqualTo(80);
		assertThat(result.getNoisy().getRecordCount()).isEqualTo(1);
		assertThat(result.getNoisy().getImprovementPercent()).isNull();
	}

	@Test
	@DisplayName("해당 환경 기록 0건 — percent null")
	void calculate_emptyBucket() {
		SpeechUnderstandingResponse result =
				EmaSpeechUnderstandingCalculator.calculate(List.of(), TODAY);

		assertThat(result.getGeneral().getPercent()).isNull();
		assertThat(result.getGeneral().getRecordCount()).isZero();
		assertThat(result.getNoisy().getPercent()).isNull();
	}

	private static EmaSpeechRoundAnswerRow row(
			LocalDate answeredDate, Long q1, Long q4, Long y1) {
		EmaSpeechRoundAnswerRow row = new EmaSpeechRoundAnswerRow();
		row.setEmaRoundId(1L);
		row.setQ1ItemId(q1);
		row.setQ4ItemId(q4);
		row.setY1ItemId(y1);
		row.setAnsweredAt(LocalDateTime.of(answeredDate, java.time.LocalTime.NOON));
		return row;
	}
}
