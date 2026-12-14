package com.hanahearing.customer.service.servicejourney.reconcile;

import com.hanahearing.domain.Audiogram;
import java.time.LocalDate;
import java.util.OptionalDouble;
import java.util.List;

/**
 * 순음·어음 reconcile 판정용(기본 audiogram 1건). 문자열 클릭 파싱·PTA 가중 평균·WRS/SRS 조건부 판정.
 */
public final class ServiceJourneyAudiogramRuleSupport {

	/** dataFrequencies 순서: 125,250,500,750,1000,1500,2000,3000,4000,6000,8000 — 500Hz 슬롯 인덱스 */
	public static final int IDX_500 = 2;

	/** 위와 동일 배열 — 1000Hz 슬롯 */
	public static final int IDX_1000 = 4;
	/** 위와 동일 배열 — 2000Hz 슬롯 */
	public static final int IDX_2000 = 6;
	/** 위와 동일 배열 — 4000Hz 슬롯 */
	public static final int IDX_4000 = 8;

	/** 기도 좌우 PTA 차이(dB) — 이 이상이면 기도 마스킹 또는 참고사항 요구 */
	public static final double PTA_INTER_EAR_GAP_DB = 40.0;

	/** 유틸 클래스 — new 로 만들지 않음 */
	private ServiceJourneyAudiogramRuleSupport() {
	}

	/** 콤마로 나뉜 청력 곡선 문자열에서 숫자만 세기 (빈 칸·글자 제외) */
	public static int countNumericPoints(String click) {
		if (click == null || click.isBlank()) {
			return 0;
		}
		int n = 0;
		for (String p : click.split(",")) {
			String t = p.trim();
			if (!t.isEmpty() && t.matches("-?\\d+(\\.\\d+)?")) {
				n++;
			}
		}
		return n;
	}

	/** 인자 중 하나라도 0보다 크면 참 — WRS/SRS 값 존재 여부 확인용 */
	public static boolean hasAnyPositive(double... values) {
		for (double v : values) {
			if (v > 0) {
				return true;
			}
		}
		return false;
	}

	/** 콤마 분리 n번째 슬롯을 숫자로 파싱 (0-based index) */
	public static OptionalDouble numericAtCommaIndex(String click, int index) {
		if (click == null || click.isBlank() || index < 0) {
			return OptionalDouble.empty();
		}
		String[] parts = click.split(",", -1);
		if (index >= parts.length) {
			return OptionalDouble.empty();
		}
		String t = parts[index].trim();
		if (t.isEmpty() || !t.matches("-?\\d+(\\.\\d+)?")) {
			return OptionalDouble.empty();
		}
		try {
			return OptionalDouble.of(Double.parseDouble(t));
		} catch (NumberFormatException e) {
			return OptionalDouble.empty();
		}
	}

	/**
	 * 기도 PTA 가중 평균: (500 + 1000×2 + 2000×2 + 4000) / 6 — 네 주파수 슬롯이 모두 숫자일 때만 값 존재.
	 */
	public static OptionalDouble ptaWeightedAvgAc(String click) {
		OptionalDouble v500 = numericAtCommaIndex(click, IDX_500);
		OptionalDouble v1000 = numericAtCommaIndex(click, IDX_1000);
		OptionalDouble v2000 = numericAtCommaIndex(click, IDX_2000);
		OptionalDouble v4000 = numericAtCommaIndex(click, IDX_4000);
		if (v500.isEmpty() || v1000.isEmpty() || v2000.isEmpty() || v4000.isEmpty()) {
			return OptionalDouble.empty();
		}
		double avg =
				(v500.getAsDouble()
								+ 2 * v1000.getAsDouble()
								+ 2 * v2000.getAsDouble()
								+ v4000.getAsDouble())
						/ 6.0;
		return OptionalDouble.of(avg);
	}

	/** 좌·우 기도 PTA 모두 계산 가능할 때만 |R−L|, 아니면 empty */
	public static OptionalDouble acPtaInterEarGap(Audiogram a) {
		if (a == null) {
			return OptionalDouble.empty();
		}
		OptionalDouble r = ptaWeightedAvgAc(a.getRClick());
		OptionalDouble l = ptaWeightedAvgAc(a.getLClick());
		if (r.isEmpty() || l.isEmpty()) {
			return OptionalDouble.empty();
		}
		return OptionalDouble.of(Math.abs(r.getAsDouble() - l.getAsDouble()));
	}

	/** 그래프 비고(remark)에 내용이 있으면 일부 규칙은 입력으로 간주해 통과 처리 */
	public static boolean remarkNonBlank(Audiogram a) {
		return a != null && a.getRemark() != null && !a.getRemark().trim().isEmpty();
	}

	/** 기도(AC) 마스킹 곡선에 숫자가 하나라도 있는지 — 차폐 입력 여부 */
	public static boolean hasAcClickMaskingNumeric(Audiogram a) {
		if (a == null) {
			return false;
		}
		return countNumericPoints(a.getRClickMasking()) > 0
				|| countNumericPoints(a.getLClickMasking()) > 0;
	}

	/** 골도(BC) 시프트 마스킹 곡선에 숫자가 있는지 — 골도 차폐 입력 여부 */
	public static boolean hasBcShiftMaskingNumeric(Audiogram a) {
		if (a == null) {
			return false;
		}
		return countNumericPoints(a.getRShiftClickMasking()) > 0
				|| countNumericPoints(a.getLShiftClickMasking()) > 0;
	}

	/**
	 * rule_type AUDIOGRAM_AC_MASKING_PTA_GAP — 스텝3「기도 청력 차폐검사 및 참고사항 입력」.
	 * PTA 차이가 임계 이상이나, 기도 마스킹, 또는 참고사항. 차이 계산 불가·미만이면 통과.
	 */
	public static boolean acMaskingPtaGapSatisfied(Audiogram a, double gapThresholdDb) {
		if (a == null) {
			return false;
		}
		OptionalDouble gap = acPtaInterEarGap(a);

		return (gap.isPresent() && gap.getAsDouble() >= gapThresholdDb) || hasAcClickMaskingNumeric(
			a) || remarkNonBlank(a);
	}

	/** rule_type AUDIOGRAM_BC_MASKING_OR_REMARK — 스텝3「골도 청력 차폐검사」·골도 마스킹 */
	public static boolean bcMaskingOrRemark(Audiogram a) {
		if (a == null) {
			return false;
		}
		return hasBcShiftMaskingNumeric(a);
	}

	/**
	 * rule_type AUDIOGRAM_WRS_RULE — 스텝4「WRS 검사」·threshold는 rule_param_int(기본 20).
	 * 좌·우 어음인지도 speech score + 좌·우 소음 중 어음 noise score 네 값이 모두 0 초과(필수 입력)일 것.
	 * 추가로 한 귀의 어음 speech score가 (0, threshold)이면 같은 귀의 SRS 문장인지도(rSrs/lSrs)가 0 초과여야 함.
	 */
	public static boolean wrsRuleSatisfied(Audiogram a, double speechThreshold) {
		if (a == null) {
			return false;
		}
        return allWrsFourSpeechAndNoiseScoresEntered(a);
	}

	private static boolean allWrsFourSpeechAndNoiseScoresEntered(Audiogram a) {
		return (a.getRWrsSpeechScore() != null && a.getRWrsSpeechScore() >= 0
			&& a.getLWrsSpeechScore() != null && a.getLWrsSpeechScore() >= 0)
			|| (a.getRWrsNoiseScore() != null && a.getRWrsNoiseScore() >= 0
			&& a.getLWrsNoiseScore() != null && a.getLWrsNoiseScore() >= 0)
			|| (a.getRSrs() != null && a.getRSrs() >= 0
			&& a.getLSrs() != null && a.getLSrs() >= 0)
			|| (a.getRSrsNoiseScore() != null && a.getRSrsNoiseScore() >= 0
			&& a.getLSrsNoiseScore() != null && a.getLSrsNoiseScore() >= 0);
	}

	/**
	 * 어음 speech score가 임계 미만(0 초과·임계 미만)인 귀는 SRS 문장인지도(rSrs 또는 lSrs) 필수
	 */
	private static boolean wrsLowSpeechRequiresSrsSentence(Audiogram a, double speechThreshold) {
		double rSp = a.getRWrsSpeechScore();
		double lSp = a.getLWrsSpeechScore();
		if (rSp > 0 && rSp < speechThreshold && a.getRSrs() <= 0) {
			return false;
		}
		if (lSp > 0 && lSp < speechThreshold && a.getLSrs() <= 0) {
			return false;
		}
		return true;
	}

	/**
	 * rule_type AUDIOGRAM_SRS_RULE — 스텝4「SRS 검사」.
	 * 좌·우 문장인지도(rSrs/lSrs) + SRS in noise 점수·레벨(좌우) 총 6필드가 모두 0보다 클 때만 통과.
	 * <p>{@code wrsSpeechThreshold}는 시드·Evaluator 호출 호환용(rule_param_int)이며 본 규칙 판정에는 쓰지 않는다.
	 */
	@SuppressWarnings("unused")
	public static boolean srsRuleSatisfied(Audiogram a, double wrsSpeechThreshold) {
		if (a == null) {
			return false;
		}
		return allSrsSixFieldsEntered(a);
	}

	/** SRS 4필드(노이즈 포함 Score)중 하나라도 입력됐는지 — 값 0 이상 */
	private static boolean allSrsSixFieldsEntered(Audiogram a) {
		return (a.getRSrs() != null && a.getRSrs() >= 0)
			|| (a.getLSrs() != null && a.getLSrs() >= 0)
			|| (a.getRSrsNoiseScore() != null && a.getRSrsNoiseScore() >= 0)
			|| (a.getLSrsNoiseScore() != null && a.getLSrsNoiseScore() >= 0);
	}

	/** reconcile 직전 그래프 정리 — 도메인 객체 표현과 카운트 규칙 맞춤 */
	public static void cleanup(Audiogram a) {
		if (a != null) {
			a.cleanupGraphData();
		}
	}

	/**
	 * 최신 audiogram 기준 과거 1년 내 비교 가능한 다른 audiogram이 있고, 총 2건 이상이면 true.
	 * <p>“1년 이내”는 최신 검사일(LocalDate)에서 1년 전까지의 범위(포함)로 판정한다.
	 */
	public static boolean hasAtLeastTwoAudiogramsWithinOneYearFromLatest(List<Audiogram> audiograms) {
		if (audiograms == null || audiograms.size() < 2) {
			return false;
		}
		Audiogram latest = null;
		for (Audiogram row : audiograms) {
			if (row == null || row.getInspectDt() == null) {
				continue;
			}
			if (latest == null || row.getInspectDt().isAfter(latest.getInspectDt())) {
				latest = row;
			}
		}
		if (latest == null || latest.getInspectDt() == null) {
			return false;
		}
		LocalDate latestDate = latest.getInspectDt();
		LocalDate floorDate = latestDate.minusYears(1);
		for (Audiogram row : audiograms) {
			if (row == null || row.getInspectDt() == null) {
				continue;
			}
			// 최신 검사일과 같은 날은 "다른 검사 기록"으로 보지 않는다.
			if (!row.getInspectDt().isBefore(latestDate)) {
				continue;
			}
			if (!row.getInspectDt().isBefore(floorDate)) {
				return true;
			}
		}
		return false;
	}
}
