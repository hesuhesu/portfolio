package com.hanahearing.common.utils;

import java.time.LocalDate;
import java.util.Objects;

/** 주문·선결제 등에서 프로모션 단가 적용 여부를 한 규칙으로 판정한다. */
public final class PromotionPriceApplicator {

	private PromotionPriceApplicator() {
	}

	/**
	 * 프로모션가를 단가로 쓸지 여부. 본부(HH)는 항상 false, 그 외는 플래그 + 적용기간.
	 * 기간: 둘 다 NULL이면 상시, 시작만 있으면 시작일부터, 종료만 있으면 종료일까지, 둘 다 있으면 구간.
	 */
	public static boolean shouldUsePromotionPrice(
			String franchiseCode,
			Boolean isPromotion,
			LocalDate promotionStartDate,
			LocalDate promotionEndDate,
			LocalDate today) {
		if (Objects.equals(franchiseCode, "HH")) {
			return false;
		}
		if (!Boolean.TRUE.equals(isPromotion)) {
			return false;
		}
		return isWithinPromotionPeriod(promotionStartDate, promotionEndDate, today);
	}

	/** 시작 NULL이면 과거 제한 없음, 종료 NULL이면 이후 제한 없음. 둘 다 NULL이면 상시 기간 내. */
	public static boolean isWithinPromotionPeriod(
			LocalDate promotionStartDate, LocalDate promotionEndDate, LocalDate today) {
		LocalDate d = today != null ? today : LocalDate.now();
		if (promotionStartDate != null && d.isBefore(promotionStartDate)) {
			return false;
		}
		if (promotionEndDate != null && d.isAfter(promotionEndDate)) {
			return false;
		}
		return true;
	}

	/** 종료일이 있고 today가 종료일 다음 날 이후면 기간 만료 (종료일 당일까지는 유효). */
	public static boolean isPromotionPeriodEnded(LocalDate promotionEndDate, LocalDate today) {
		LocalDate d = today != null ? today : LocalDate.now();
		return promotionEndDate != null && d.isAfter(promotionEndDate);
	}

	public static long resolveProductPrice(
			String franchiseCode,
			Boolean isPromotion,
			Long promotionPrice,
			LocalDate promotionStartDate,
			LocalDate promotionEndDate,
			long tierPrice,
			LocalDate today) {
		Long promo = promotionPrice != null ? promotionPrice : 0L;
		if (shouldUsePromotionPrice(
				franchiseCode, isPromotion, promotionStartDate, promotionEndDate, today)) {
			return promo;
		}
		return tierPrice;
	}

	/**
	 * 마진율 계산용 원가. H프로모션 진행중(플래그 ON + 기간 내)이고 H프로모션가가 양수이면 그 값, 아니면 본부가.
	 */
	public static Long resolveMarginCostPrice(
			Boolean isManufacturerPromotion,
			Long manufacturerPromotionPrice,
			LocalDate manufacturerPromotionStartDate,
			LocalDate manufacturerPromotionEndDate,
			Long hqPrice,
			LocalDate today) {
		if (!Boolean.TRUE.equals(isManufacturerPromotion)) {
			return hqPrice;
		}
		if (!isWithinPromotionPeriod(
				manufacturerPromotionStartDate, manufacturerPromotionEndDate, today)) {
			return hqPrice;
		}
		if (manufacturerPromotionPrice == null || manufacturerPromotionPrice <= 0) {
			return hqPrice;
		}
		return manufacturerPromotionPrice;
	}
}
