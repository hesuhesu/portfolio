package com.hanahearing_mobile.myhearing.service;

import com.hanahearing_mobile.myhearing.dto.response.EmaSpeechRoundAnswerRow;
import com.hanahearing_mobile.myhearing.dto.response.SpeechUnderstandingResponse;
import com.hanahearing_mobile.myhearing.dto.response.SpeechUnderstandingResponse.SpeechEnvironmentMetric;
import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;

/**
 * EMA 청취기록 → 말소리 이해 능력.
 * <p>최근 30일 · Q1 착용 · Q4 일반(전혀+3~5)/소음(조금·2) · Y1(1~5) 평균 → %.
 */
public final class EmaSpeechUnderstandingCalculator {

	private static final int PERIOD_DAYS = 30;

	private EmaSpeechUnderstandingCalculator() {
	}

	public static SpeechUnderstandingResponse calculate(List<EmaSpeechRoundAnswerRow> rows) {
		return calculate(rows, LocalDate.now(Clock.systemDefaultZone()));
	}

	static SpeechUnderstandingResponse calculate(
			List<EmaSpeechRoundAnswerRow> rows, LocalDate referenceDate) {
		List<PeriodRecord> current = new ArrayList<>();
		List<PeriodRecord> previous = new ArrayList<>();

		if (rows != null) {
			for (EmaSpeechRoundAnswerRow row : rows) {
				PeriodRecord record = toPeriodRecord(row);
				if (record == null) {
					continue;
				}
				int daysAgo = (int) ChronoUnit.DAYS.between(record.answeredDate(), referenceDate);
				if (daysAgo < 0 || daysAgo >= PERIOD_DAYS * 2) {
					continue;
				}
				if (daysAgo < PERIOD_DAYS) {
					current.add(record);
				} else {
					previous.add(record);
				}
			}
		}

		return SpeechUnderstandingResponse.builder()
				.general(buildMetric(current, previous, Environment.GENERAL))
				.noisy(buildMetric(current, previous, Environment.NOISY))
				.build();
	}

	private static PeriodRecord toPeriodRecord(EmaSpeechRoundAnswerRow row) {
		if (row == null
				|| !EmaWearingPathDetector.isWearingForSpeech(
						row.getQ1ItemId(), row.getQ4ItemId(), row.getY1ItemId())) {
			return null;
		}
		Integer y1Score =
				EmaScaleScoreResolver.resolveFivePointScore(
						row.getY1ItemId(), 700L, row.getY1ItemText(), row.getY1ScaleOrdinal());
		if (y1Score == null
				|| !EmaQ4EnvironmentClassifier.isGeneralEnvironment(
						row.getQ4ScaleOrdinal(), row.getQ4ItemText(), row.getQ4ItemId())
						&& !EmaQ4EnvironmentClassifier.isNoisyEnvironment(
								row.getQ4ScaleOrdinal(), row.getQ4ItemText(), row.getQ4ItemId())) {
			return null;
		}
		LocalDate answeredDate = resolveAnsweredDate(row.getAnsweredAt());
		if (answeredDate == null) {
			return null;
		}
		return new PeriodRecord(
				row.getQ4ItemId(),
				row.getQ4ItemText(),
				row.getQ4ScaleOrdinal(),
				y1Score,
				answeredDate);
	}

	private static LocalDate resolveAnsweredDate(LocalDateTime answeredAt) {
		return answeredAt == null ? null : answeredAt.toLocalDate();
	}

	private static SpeechEnvironmentMetric buildMetric(
			List<PeriodRecord> current,
			List<PeriodRecord> previous,
			Environment environment) {
		List<Integer> currentScores = filterScores(current, environment);
		List<Integer> previousScores = filterScores(previous, environment);

		Integer currentPercent = toPercent(currentScores);
		Integer previousPercent = toPercent(previousScores);
		Integer improvement =
				currentPercent != null && previousPercent != null
						? currentPercent - previousPercent
						: null;

		return SpeechEnvironmentMetric.builder()
				.percent(currentPercent)
				.recordCount(currentScores.size())
				.improvementPercent(improvement)
				.build();
	}

	private static List<Integer> filterScores(
			List<PeriodRecord> records, Environment environment) {
		return records.stream()
				.filter(environment::matches)
				.map(PeriodRecord::y1Score)
				.toList();
	}

	private static Integer toPercent(List<Integer> y1Scores) {
		if (y1Scores.isEmpty()) {
			return null;
		}
		double avg = y1Scores.stream().mapToInt(Integer::intValue).average().orElse(0);
		return (int) Math.round(avg / 5.0 * 100.0);
	}

	/** Q4 401~405 → 1~5 (레거시 — EmaScaleScoreResolver 우선) */
	static Integer toNoiseLevel(Long itemId) {
		return EmaScaleScoreResolver.resolveFivePointScore(itemId, 400L, null);
	}

	/** Y1 701~705만 유효 (레거시 — EmaScaleScoreResolver 우선) */
	static Integer toY1Score(Long itemId) {
		return EmaScaleScoreResolver.resolveFivePointScore(itemId, 700L, null);
	}

	private enum Environment {
		GENERAL {
			@Override
			boolean matches(PeriodRecord record) {
				return EmaQ4EnvironmentClassifier.isGeneralEnvironment(
						record.q4ScaleOrdinal(), record.q4ItemText(), record.q4ItemId());
			}
		},
		NOISY {
			@Override
			boolean matches(PeriodRecord record) {
				return EmaQ4EnvironmentClassifier.isNoisyEnvironment(
						record.q4ScaleOrdinal(), record.q4ItemText(), record.q4ItemId());
			}
		};

		abstract boolean matches(PeriodRecord record);
	}

	private record PeriodRecord(
			Long q4ItemId,
			String q4ItemText,
			Integer q4ScaleOrdinal,
			int y1Score,
			LocalDate answeredDate) {}
}
