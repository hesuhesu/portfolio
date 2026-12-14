package com.hanahearing_mobile.point.service;

import com.hanahearing_mobile.ema.policy.EmaPointPolicy;
import com.hanahearing_mobile.point.domain.PointHistory;
import com.hanahearing_mobile.point.dto.response.PointHistoryItemResponse;
import com.hanahearing_mobile.point.policy.PointMilestonePolicy;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * mo_point_history → 앱 표시 라벨 변환
 */
final class PointHistoryPresenter {

	private static final Pattern DAILY_SEQUENCE_PATTERN =
			Pattern.compile("dailySequence=(\\d+)");

	private static final Pattern TARGET_ROUNDS_PATTERN =
			Pattern.compile("targetRounds=(\\d+)");

	private PointHistoryPresenter() {
	}

	static PointHistoryItemResponse toResponse(PointHistory history, LocalDate today) {
		String category = extractCategory(history.getDetail());
		int dailySequence = extractDailySequence(history.getDetail());
		boolean isEarn = history.isEarn();

		String title = resolveTitle(
				category, isEarn, history.getDetail(), history.getCreatedAt(), dailySequence);
		String subtitle = resolveSubtitle(category, isEarn);
		String iconType = resolveIconType(category, isEarn, dailySequence);
		String timeLabel = formatRelativeDate(history.getCreatedAt(), today);

		return PointHistoryItemResponse.builder()
				.pointHistoryId(history.getPointHistoryId())
				.title(title)
				.subtitle(subtitle)
				.timeLabel(timeLabel)
				.changedAmount(history.getChangedAmount())
				.iconType(iconType)
				.createdAt(history.getCreatedAt())
				.build();
	}

	private static String extractCategory(String detail) {
		if (detail == null || detail.isBlank()) {
			return "";
		}
		int pipe = detail.indexOf('|');
		return pipe >= 0 ? detail.substring(0, pipe).trim() : detail.trim();
	}

	private static int extractDailySequence(String detail) {
		if (detail == null) {
			return 0;
		}
		Matcher matcher = DAILY_SEQUENCE_PATTERN.matcher(detail);
		if (!matcher.find()) {
			return 0;
		}
		try {
			return Integer.parseInt(matcher.group(1));
		} catch (NumberFormatException ex) {
			return 0;
		}
	}

	private static int extractTargetRounds(String detail) {
		if (detail == null) {
			return 0;
		}
		Matcher matcher = TARGET_ROUNDS_PATTERN.matcher(detail);
		if (!matcher.find()) {
			return 0;
		}
		try {
			return Integer.parseInt(matcher.group(1));
		} catch (NumberFormatException ex) {
			return 0;
		}
	}

	private static String resolveTitle(
			String category,
			boolean isEarn,
			String detail,
			LocalDateTime createdAt,
			int dailySequence) {
		if (!isEarn) {
			if ("GIFT_REDEEM".equals(category)) {
				return "포인트 교환";
			}
			if ("CASH_EXCHANGE".equals(category)) {
				return "포인트 환전";
			}
			return "포인트 사용";
		}
		if (EmaPointPolicy.DETAIL_SURVEY_COMPLETE.equals(category)
				|| EmaPointPolicy.DETAIL_FREE_COMMENT.equals(category)) {
			return formatRecordTitle(createdAt, dailySequence);
		}
		if (PointMilestonePolicy.DETAIL_MILESTONE_BONUS_100.equals(category)
				|| PointMilestonePolicy.DETAIL_MILESTONE_BONUS_200.equals(category)) {
			int targetRounds = extractTargetRounds(detail);
			return targetRounds > 0
					? targetRounds + "회 누적 기록 보너스"
					: "누적 기록 보너스";
		}
		return "포인트 적립";
	}

	private static String resolveSubtitle(String category, boolean isEarn) {
		if ("GIFT_REDEEM".equals(category) && !isEarn) {
			return "교환";
		}
		if ("CASH_EXCHANGE".equals(category) && !isEarn) {
			return "환전 신청";
		}
		return "";
	}

	/**
	 * yy-MM-dd N차 기록 — 예: 26-06-29 1차 기록
	 */
	private static String formatRecordTitle(LocalDateTime createdAt, int dailySequence) {
		String dateLabel = createdAt != null
				? createdAt.format(DateTimeFormatter.ofPattern("yy-MM-dd", Locale.KOREA))
				: "";
		String roundLabel = dailySequence > 0 ? dailySequence + "차 기록" : "기록";
		if (dateLabel.isBlank()) {
			return roundLabel;
		}
		return dateLabel + " " + roundLabel;
	}

	private static String resolveIconType(String category, boolean isEarn, int dailySequence) {
		if (!isEarn) {
			return "coupon";
		}
		if (EmaPointPolicy.DETAIL_SURVEY_COMPLETE.equals(category)
				|| EmaPointPolicy.DETAIL_FREE_COMMENT.equals(category)) {
			return resolveRecordIconType(dailySequence);
		}
		return "sun";
	}

	/**
	 * 1·2차 낮(sun), 3·4차 밤(moon)
	 */
	private static String resolveRecordIconType(int dailySequence) {
		return dailySequence >= 3 ? "moon" : "sun";
	}

	private static String formatRelativeDate(LocalDateTime createdAt, LocalDate today) {
		if (createdAt == null) {
			return "";
		}
		LocalDate createdDate = createdAt.toLocalDate();
		long days = ChronoUnit.DAYS.between(createdDate, today);
		if (days == 0) {
			return "오늘";
		}
		if (days == 1) {
			return "어제";
		}
		if (days <= 7) {
			return days + "일전";
		}
		return createdDate.format(DateTimeFormatter.ofPattern("yyyy.MM.dd", Locale.KOREA));
	}
}
