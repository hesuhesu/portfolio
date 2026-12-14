package com.hanahearing_mobile.myhearing.service;

import com.hanahearing_mobile.myhearing.dto.response.EmaMonthlyReportRoundRow;
import com.hanahearing_mobile.myhearing.dto.response.EmaMonthlyReportY3Row;
import com.hanahearing_mobile.myhearing.dto.response.MonthlyReportResponse;
import com.hanahearing_mobile.myhearing.dto.response.MonthlyReportResponse.AdaptationSummary;
import com.hanahearing_mobile.myhearing.dto.response.MonthlyReportResponse.Badge;
import com.hanahearing_mobile.myhearing.dto.response.MonthlyReportResponse.BestAchievement;
import com.hanahearing_mobile.myhearing.dto.response.MonthlyReportResponse.GroupedMetric;
import com.hanahearing_mobile.myhearing.dto.response.MonthlyReportResponse.RankedCount;
import com.hanahearing_mobile.myhearing.dto.response.MonthlyReportResponse.TimeSlotWear;
import com.hanahearing_mobile.myhearing.dto.response.SpeechUnderstandingResponse;
import com.hanahearing_mobile.myhearing.dto.response.SpeechUnderstandingResponse.SpeechEnvironmentMetric;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.function.Function;
import java.util.stream.Collectors;

/** EMA 청취기록 → 월간 리포트 집계 (환경=Q2+Y1, 활동·이해도=Q3+Y1, 청취노력=Y2, 불편=Y3) */
public final class MonthlyReportCalculator {

	private static final int TOP_DISCOMFORT_LIMIT = 4;

	private static final Map<Long, String> Q2_LABELS =
			Map.of(
					201L, "집",
					202L, "식당/카페",
					203L, "병원/관공서",
					204L, "야외",
					205L, "직장/모임");

	private static final Map<Long, String> Q3_LABELS =
			Map.of(
					302L, "TV 시청",
					303L, "1:1 대화",
					304L, "그룹 대화",
					305L, "전화 통화");

	private static final Map<Long, String> Y3_LABELS =
			Map.of(
					901L, "소음 환경",
					902L, "소리 질감/울림",
					903L, "말소리가 잘 안 들림",
					904L, "울림/반향",
					905L, "본인 목소리",
					906L, "착용감 불편",
					907L, "연결/배터리 문제");

	private static final Map<Integer, String> TIME_SLOT_LABELS =
			Map.of(
					1, "오전(9-12)",
					2, "점심(12-14)",
					3, "오후(14-18)",
					4, "저녁(18-22)");

	private MonthlyReportCalculator() {}

	public static MonthlyReportResponse calculate(
			YearMonth yearMonth,
			List<EmaMonthlyReportRoundRow> currentRounds,
			List<EmaMonthlyReportY3Row> currentY3Items,
			List<EmaMonthlyReportRoundRow> previousRounds) {
		List<RoundRecord> current = toRoundRecords(currentRounds);
		List<RoundRecord> previous = toRoundRecords(previousRounds);
		Map<Long, List<Long>> y3ByRound = groupY3(currentY3Items);
		Map<Long, String> y3Labels = buildY3LabelMap(currentY3Items);

		AdaptationSummary adaptation = buildAdaptationSummary(current);
		SpeechUnderstandingResponse speech = buildMonthlySpeech(current, previous);
		BestAchievement bestAchievement = buildBestAchievement(current, previous, speech);

		return MonthlyReportResponse.builder()
				.yearMonth(yearMonth.toString())
				.bestAchievement(bestAchievement)
				.adaptationSummary(adaptation)
				.speechUnderstanding(speech)
				.environmentSatisfaction(buildEnvironmentMetrics(current))
				.activityUnderstanding(buildActivityMetrics(current))
				.timeSlotWear(buildTimeSlotWear(current))
				.discomfortTop(buildDiscomfortTop(current, y3ByRound, y3Labels))
				.badges(buildBadges(current, adaptation))
				.insights(buildInsights(adaptation, speech))
				.build();
	}

	private static List<RoundRecord> toRoundRecords(List<EmaMonthlyReportRoundRow> rows) {
		if (rows == null || rows.isEmpty()) {
			return List.of();
		}
		return rows.stream().map(MonthlyReportCalculator::toRoundRecord).filter(Objects::nonNull).toList();
	}

	private static RoundRecord toRoundRecord(EmaMonthlyReportRoundRow row) {
		if (row == null || row.getEmaDate() == null) {
			return null;
		}
		boolean wearing =
				EmaWearingPathDetector.isWearingPath(
						row.getQ1ItemId(),
						row.getQ1ItemText(),
						row.getQ2ItemId(),
						row.getQ3ItemId(),
						row.getQ4ItemId(),
						row.getY1ItemId(),
						row.getY2ItemId());
		Integer y1Score =
				EmaScaleScoreResolver.resolveFivePointScore(
						row.getY1ItemId(), 700L, row.getY1ItemText(), row.getY1ScaleOrdinal());
		Integer y2Score =
				EmaScaleScoreResolver.resolveFivePointScore(
						row.getY2ItemId(), 800L, row.getY2ItemText(), row.getY2ScaleOrdinal());
		Integer noiseLevel =
				EmaScaleScoreResolver.resolveFivePointScore(
						row.getQ4ItemId(), 400L, row.getQ4ItemText(), row.getQ4ScaleOrdinal());
		return new RoundRecord(
				row.getEmaRoundId(),
				row.getDailySequence(),
				row.getEmaDate(),
				wearing,
				row.getQ2ItemId(),
				resolveGroupedLabel(row.getQ2ItemId(), row.getQ2ItemText(), Q2_LABELS),
				row.getQ3ItemId(),
				resolveGroupedLabel(row.getQ3ItemId(), row.getQ3ItemText(), Q3_LABELS),
				row.getQ4ItemId(),
				row.getQ4ItemText(),
				row.getQ4ScaleOrdinal(),
				noiseLevel,
				y1Score,
				y2Score);
	}

	private static String resolveGroupedLabel(
			Long itemId, String itemText, Map<Long, String> fallback) {
		if (itemText != null && !itemText.isBlank()) {
			return itemText.trim();
		}
		if (itemId != null) {
			return fallback.getOrDefault(itemId, "기타");
		}
		return "기타";
	}

	private static Map<Long, List<Long>> groupY3(List<EmaMonthlyReportY3Row> rows) {
		if (rows == null || rows.isEmpty()) {
			return Map.of();
		}
		Map<Long, List<Long>> grouped = new HashMap<>();
		for (EmaMonthlyReportY3Row row : rows) {
			if (row == null || row.getEmaRoundId() == null || row.getY3ItemId() == null) {
				continue;
			}
			grouped.computeIfAbsent(row.getEmaRoundId(), ignored -> new ArrayList<>()).add(row.getY3ItemId());
		}
		return grouped;
	}

	private static AdaptationSummary buildAdaptationSummary(List<RoundRecord> rounds) {
		int total = rounds.size();
		int wearing = (int) rounds.stream().filter(RoundRecord::wearing).count();
		Integer wearingRate = total > 0 ? Math.round(wearing * 100f / total) : null;

		List<Integer> satisfactionScores =
				rounds.stream()
						.filter(RoundRecord::wearing)
						.filter(r -> r.q2ItemId() != null)
						.map(RoundRecord::y1Score)
						.filter(Objects::nonNull)
						.toList();
		List<Integer> understandingScores =
				rounds.stream()
						.filter(RoundRecord::wearing)
						.filter(r -> r.q3ItemId() != null)
						.map(RoundRecord::y1Score)
						.filter(Objects::nonNull)
						.toList();
		List<Integer> effortScores =
				rounds.stream()
						.filter(RoundRecord::wearing)
						.map(RoundRecord::y2Score)
						.filter(Objects::nonNull)
						.toList();

		Double satisfaction = averageOneDecimal(satisfactionScores);
		Double understanding = averageOneDecimal(understandingScores);
		Double effort = averageOneDecimal(effortScores);

		return AdaptationSummary.builder()
				.wearingRatePercent(wearingRate)
				.satisfactionAvg(satisfaction)
				.understandingAvg(understanding)
				.effortAvg(effort)
				.totalRecords(total)
				.wearingRecords(wearing)
				.build();
	}

	private static SpeechUnderstandingResponse buildMonthlySpeech(
			List<RoundRecord> current, List<RoundRecord> previous) {
		return SpeechUnderstandingResponse.builder()
				.general(buildSpeechMetric(current, previous, NoiseBucket.GENERAL))
				.noisy(buildSpeechMetric(current, previous, NoiseBucket.NOISY))
				.build();
	}

	private static SpeechEnvironmentMetric buildSpeechMetric(
			List<RoundRecord> current, List<RoundRecord> previous, NoiseBucket bucket) {
		List<Integer> currentScores = filterY1Scores(current, bucket);
		List<Integer> previousScores = filterY1Scores(previous, bucket);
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

	private static List<Integer> filterY1Scores(List<RoundRecord> rounds, NoiseBucket bucket) {
		return rounds.stream()
				.filter(RoundRecord::wearing)
				.filter(bucket::matches)
				.map(RoundRecord::y1Score)
				.filter(Objects::nonNull)
				.toList();
	}

	private static Integer toSpeechPercent(List<RoundRecord> rounds, NoiseBucket bucket) {
		return toPercent(filterY1Scores(rounds, bucket));
	}

	private static Integer toPercent(List<Integer> y1Scores) {
		if (y1Scores.isEmpty()) {
			return null;
		}
		double avg = y1Scores.stream().mapToInt(Integer::intValue).average().orElse(0);
		return (int) Math.round(avg / 5.0 * 100.0);
	}

	private static BestAchievement buildBestAchievement(
			List<RoundRecord> current,
			List<RoundRecord> previous,
			SpeechUnderstandingResponse speech) {
		Integer currentWear = wearingRatePercent(current);
		Integer previousWear = wearingRatePercent(previous);
		Integer wearDelta = delta(currentWear, previousWear);

		Double currentSat = averageOneDecimal(
				current.stream()
						.filter(RoundRecord::wearing)
						.map(RoundRecord::y1Score)
						.filter(Objects::nonNull)
						.toList());
		Double previousSat = averageOneDecimal(
				previous.stream()
						.filter(RoundRecord::wearing)
						.map(RoundRecord::y1Score)
						.filter(Objects::nonNull)
						.toList());
		Integer satDelta =
				currentSat != null && previousSat != null
						? (int) Math.round((currentSat - previousSat) * 10)
						: null;

		Integer speechDelta = speech.getGeneral() != null ? speech.getGeneral().getImprovementPercent() : null;

		MetricDelta best = MetricDelta.NONE;
		if (wearDelta != null && wearDelta > best.delta) {
			best = new MetricDelta("착용률", formatSignedPercent(wearDelta), wearDelta);
		}
		if (satDelta != null && satDelta > best.delta) {
			best = new MetricDelta("만족도", formatSignedTenth(satDelta), satDelta);
		}
		if (speechDelta != null && speechDelta > best.delta) {
			best = new MetricDelta("말소리 이해", formatSignedPercent(speechDelta), speechDelta);
		}

		if (best.delta <= 0) {
			return null;
		}
		return BestAchievement.builder().label("이번달 최고 성과").valueText(best.label + " " + best.value).build();
	}

	private static Integer wearingRatePercent(List<RoundRecord> rounds) {
		if (rounds.isEmpty()) {
			return null;
		}
		int wearing = (int) rounds.stream().filter(RoundRecord::wearing).count();
		return Math.round(wearing * 100f / rounds.size());
	}

	private static Integer delta(Integer current, Integer previous) {
		if (current == null || previous == null) {
			return null;
		}
		return current - previous;
	}

	private static String formatSignedPercent(int value) {
		return (value > 0 ? "+" : "") + value + "%";
	}

	private static String formatSignedTenth(int tenthDelta) {
		double value = tenthDelta / 10.0;
		String prefix = value > 0 ? "+" : "";
		return prefix + trimTrailingZero(value);
	}

	private static Map<Long, String> buildY3LabelMap(List<EmaMonthlyReportY3Row> rows) {
		if (rows == null || rows.isEmpty()) {
			return Map.of();
		}
		Map<Long, String> labels = new HashMap<>();
		for (EmaMonthlyReportY3Row row : rows) {
			if (row == null || row.getY3ItemId() == null) {
				continue;
			}
			if (row.getY3ItemText() != null && !row.getY3ItemText().isBlank()) {
				labels.putIfAbsent(row.getY3ItemId(), row.getY3ItemText().trim());
			}
		}
		return labels;
	}

	private static List<GroupedMetric> buildEnvironmentMetrics(List<RoundRecord> rounds) {
		return buildGroupedMetrics(
				rounds.stream()
						.filter(RoundRecord::wearing)
						.filter(r -> r.q2ItemId() != null && r.y1Score() != null)
						.collect(Collectors.groupingBy(RoundRecord::q2ItemId)),
				rounds.stream()
						.filter(RoundRecord::wearing)
						.filter(r -> r.q2ItemId() != null && r.y1Score() != null)
						.collect(
								Collectors.toMap(
										RoundRecord::q2ItemId,
										RoundRecord::q2Label,
										(left, right) -> left)),
				RoundRecord::y1Score);
	}

	/** 활동별 말소리 이해도 — Q3 활동 × Y1(말소리 이해) 평균 */
	private static List<GroupedMetric> buildActivityMetrics(List<RoundRecord> rounds) {
		return buildGroupedMetrics(
				rounds.stream()
						.filter(RoundRecord::wearing)
						.filter(r -> r.q3ItemId() != null && r.y1Score() != null)
						.collect(Collectors.groupingBy(RoundRecord::q3ItemId)),
				rounds.stream()
						.filter(RoundRecord::wearing)
						.filter(r -> r.q3ItemId() != null && r.y1Score() != null)
						.collect(
								Collectors.toMap(
										RoundRecord::q3ItemId,
										RoundRecord::q3Label,
										(left, right) -> left)),
				RoundRecord::y1Score);
	}

	private static List<GroupedMetric> buildGroupedMetrics(
			Map<Long, List<RoundRecord>> grouped,
			Map<Long, String> labelsByItemId,
			Function<RoundRecord, Integer> scoreExtractor) {
		List<GroupedMetric> metrics = new ArrayList<>();
		for (Map.Entry<Long, List<RoundRecord>> entry : grouped.entrySet()) {
			List<RoundRecord> bucket = entry.getValue();
			if (bucket.isEmpty()) {
				continue;
			}
			List<Integer> scores =
					bucket.stream()
							.map(scoreExtractor)
							.filter(Objects::nonNull)
							.toList();
			if (scores.isEmpty()) {
				continue;
			}
			Double avg = averageOneDecimal(scores);
			int barPercent = avg != null ? (int) Math.round(avg / 5.0 * 100.0) : 0;
			String label = labelsByItemId.getOrDefault(entry.getKey(), "기타");
			metrics.add(
					GroupedMetric.builder()
							.label(label)
							.score(avg)
							.count(scores.size())
							.barPercent(barPercent)
							.build());
		}
		metrics.sort(Comparator.comparing(GroupedMetric::getScore, Comparator.nullsLast(Comparator.reverseOrder())));
		return metrics;
	}

	private static List<TimeSlotWear> buildTimeSlotWear(List<RoundRecord> rounds) {
		Map<Integer, Integer> counts = new LinkedHashMap<>();
		for (int slot = 1; slot <= 4; slot++) {
			int finalSlot = slot;
			int wearing =
					(int)
							rounds.stream()
									.filter(r -> Objects.equals(r.dailySequence(), finalSlot))
									.filter(RoundRecord::wearing)
									.count();
			counts.put(slot, wearing);
		}
		int max = counts.values().stream().mapToInt(Integer::intValue).max().orElse(0);

		List<TimeSlotWear> result = new ArrayList<>();
		for (Map.Entry<Integer, Integer> entry : counts.entrySet()) {
			int count = entry.getValue();
			int barPercent = max > 0 ? Math.round(count * 100f / max) : 0;
			result.add(
					TimeSlotWear.builder()
							.dailySequence(entry.getKey())
							.label(TIME_SLOT_LABELS.get(entry.getKey()))
							.wearingCount(count)
							.barPercent(barPercent)
							.build());
		}
		return result;
	}

	private static List<RankedCount> buildDiscomfortTop(
			List<RoundRecord> rounds,
			Map<Long, List<Long>> y3ByRound,
			Map<Long, String> y3Labels) {
		Map<Long, Integer> counts = new HashMap<>();
		for (RoundRecord round : rounds) {
			if (!round.wearing() || round.emaRoundId() == null) {
				continue;
			}
			for (Long itemId : y3ByRound.getOrDefault(round.emaRoundId(), List.of())) {
				if (itemId == null) {
					continue;
				}
				counts.merge(itemId, 1, Integer::sum);
			}
		}

		List<Map.Entry<Long, Integer>> sorted =
				counts.entrySet().stream()
						.sorted(Map.Entry.<Long, Integer>comparingByValue().reversed())
						.limit(TOP_DISCOMFORT_LIMIT)
						.toList();
		int max = sorted.stream().mapToInt(Map.Entry::getValue).max().orElse(0);

		List<RankedCount> result = new ArrayList<>();
		for (Map.Entry<Long, Integer> entry : sorted) {
			int count = entry.getValue();
			int barPercent = max > 0 ? Math.round(count * 100f / max) : 0;
			String label =
					y3Labels.getOrDefault(
							entry.getKey(), Y3_LABELS.getOrDefault(entry.getKey(), "기타"));
			result.add(
					RankedCount.builder()
							.label(label)
							.count(count)
							.barPercent(barPercent)
							.build());
		}
		return result;
	}

	private static List<Badge> buildBadges(List<RoundRecord> rounds, AdaptationSummary adaptation) {
		int streak = maxConsecutiveDays(rounds);
		boolean steady = adaptation.getTotalRecords() != null && adaptation.getTotalRecords() >= 20;
		boolean wearingMaster =
				adaptation.getWearingRatePercent() != null && adaptation.getWearingRatePercent() >= 80;
		boolean satisfaction =
				adaptation.getSatisfactionAvg() != null && adaptation.getSatisfactionAvg() >= 4.0;
		boolean streakBadge = streak >= 7;

		return List.of(
				Badge.builder()
						.code("STEADY_RECORD")
						.title("꾸준한 기록")
						.description("이번 달\n20회 이상 기록")
						.achieved(steady)
						.build(),
				Badge.builder()
						.code("WEARING_MASTER")
						.title("착용 마스터")
						.description("착용률\n80% 이상")
						.achieved(wearingMaster)
						.build(),
				Badge.builder()
						.code("SATISFACTION")
						.title("만족 달성")
						.description("평균 만족도\n4.0 이상")
						.achieved(satisfaction)
						.build(),
				Badge.builder()
						.code("STREAK")
						.title("연속 기록왕")
						.description("7일\n연속 기록")
						.achieved(streakBadge)
						.build());
	}

	private static int maxConsecutiveDays(List<RoundRecord> rounds) {
		if (rounds.isEmpty()) {
			return 0;
		}
		List<LocalDate> dates =
				rounds.stream().map(RoundRecord::emaDate).distinct().sorted().toList();
		int max = 1;
		int current = 1;
		for (int i = 1; i < dates.size(); i++) {
			long gap = ChronoUnit.DAYS.between(dates.get(i - 1), dates.get(i));
			if (gap == 1) {
				current++;
				max = Math.max(max, current);
			} else {
				current = 1;
			}
		}
		return max;
	}

	private static List<String> buildInsights(AdaptationSummary adaptation, SpeechUnderstandingResponse speech) {
		List<String> insights = new ArrayList<>();

		if (adaptation.getWearingRatePercent() != null && adaptation.getTotalRecords() != null && adaptation.getTotalRecords() > 0) {
			String stage =
					adaptation.getWearingRatePercent() >= 80
							? "안정 단계"
							: adaptation.getWearingRatePercent() >= 50 ? "적응 단계" : "시작 단계";
			insights.add(
					"🎯 착용률 "
							+ adaptation.getWearingRatePercent()
							+ "%로 "
							+ stage
							+ "에 있습니다.\n꾸준한 착용이 뇌의 소리 처리 능력 향상에 도움이 됩니다.");
		}

		if (adaptation.getEffortAvg() != null) {
			String effortMessage =
					adaptation.getEffortAvg() <= 3.0
							? "대화할 때 덜 힘들어지고 있다는 뜻이에요!\n뇌가 소리 처리에 익숙해지고 있는 증거입니다."
							: "청취에 더 집중이 필요한 시기일 수 있어요.\n조용한 환경에서 짧게라도 착용 시간을 늘려 보세요.";
			insights.add(
					"💪 청취 노력도가 "
							+ trimTrailingZero(adaptation.getEffortAvg())
							+ "입니다.\n"
							+ effortMessage);
		}

		SpeechEnvironmentMetric general = speech.getGeneral();
		if (general != null
				&& general.getPercent() != null
				&& general.getRecordCount() != null
				&& general.getRecordCount() > 0) {
			String improvementText =
					general.getImprovementPercent() != null && general.getImprovementPercent() > 0
							? "말소리 이해도가 "
									+ formatSignedPercent(general.getImprovementPercent())
									+ " 향상!\n"
							: "이번 달 일반 환경 말소리 이해는 "
									+ general.getPercent()
									+ "%입니다.\n";
			insights.add(
					"🌟 "
							+ improvementText
							+ "보청기를 통한 꾸준한 청각 자극이 언어 이해에 도움이 됩니다.");
		}

		if (insights.isEmpty()) {
			insights.add("이번 달 청취 기록이 아직 없습니다.\n하루 네 번의 짧은 기록으로 나만의 리포트를 만들어 보세요.");
		}

		return insights;
	}

	private static Double averageOneDecimal(List<Integer> values) {
		if (values == null || values.isEmpty()) {
			return null;
		}
		double avg = values.stream().mapToInt(Integer::intValue).average().orElse(0);
		return roundOneDecimal(avg);
	}

	private static Double roundOneDecimal(double value) {
		return Math.round(value * 10.0) / 10.0;
	}

	private static String trimTrailingZero(double value) {
		if (Math.abs(value - Math.rint(value)) < 0.001) {
			return String.valueOf((long) Math.rint(value));
		}
		return String.valueOf(value);
	}

	private enum NoiseBucket {
		GENERAL {
			@Override
			boolean matches(RoundRecord record) {
				return EmaQ4EnvironmentClassifier.isGeneralEnvironment(
						record.q4ScaleOrdinal(), record.q4ItemText(), record.q4ItemId());
			}
		},
		NOISY {
			@Override
			boolean matches(RoundRecord record) {
				return EmaQ4EnvironmentClassifier.isNoisyEnvironment(
						record.q4ScaleOrdinal(), record.q4ItemText(), record.q4ItemId());
			}
		};

		abstract boolean matches(RoundRecord record);
	}

	private record RoundRecord(
			Long emaRoundId,
			Integer dailySequence,
			LocalDate emaDate,
			boolean wearing,
			Long q2ItemId,
			String q2Label,
			Long q3ItemId,
			String q3Label,
			Long q4ItemId,
			String q4ItemText,
			Integer q4ScaleOrdinal,
			Integer noiseLevel,
			Integer y1Score,
			Integer y2Score) {}

	private record MetricDelta(String label, String value, int delta) {
		static final MetricDelta NONE = new MetricDelta("", "", Integer.MIN_VALUE);
	}
}
