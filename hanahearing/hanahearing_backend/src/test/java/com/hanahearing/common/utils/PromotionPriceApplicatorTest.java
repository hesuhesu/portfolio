package com.hanahearing.common.utils;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.LocalDate;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

/** 선결제·주문과 동일한 프로모션 단가 규칙(HH 제외, 플래그, 기간) 검증 */
class PromotionPriceApplicatorTest {

	private static final LocalDate TODAY = LocalDate.of(2026, 6, 15);

	@Nested
	@DisplayName("resolveProductPrice")
	class ResolveProductPrice {

		@Test
		@DisplayName("HH는 항상 등급가(프로모션 플래그·가격 무시)")
		void hh_alwaysTier() {
			long tier = 7000L;
			long promo = 1000L;
			long r = PromotionPriceApplicator.resolveProductPrice(
					"HH", true, promo, null, null, tier, TODAY);
			assertThat(r).isEqualTo(tier);
		}

		@Test
		@DisplayName("비HH + isPromotion true + 기간 무제한(null,null) → 프로모션가")
		void nonHh_promotionNoDates_usesPromo() {
			long tier = 5000L;
			long promo = 3000L;
			long r = PromotionPriceApplicator.resolveProductPrice(
					"G", true, promo, null, null, tier, TODAY);
			assertThat(r).isEqualTo(promo);
		}

		@Test
		@DisplayName("비HH + isPromotion false → 등급가")
		void nonHh_promotionOff_usesTier() {
			long tier = 5000L;
			long promo = 3000L;
			long r = PromotionPriceApplicator.resolveProductPrice(
					"G", false, promo, null, null, tier, TODAY);
			assertThat(r).isEqualTo(tier);
		}

		@Test
		@DisplayName("비HH + isPromotion null → 등급가(구 삼항 !Boolean 시 NPE와 대비)")
		void nonHh_promotionNull_usesTier() {
			long tier = 5000L;
			long promo = 3000L;
			long r = PromotionPriceApplicator.resolveProductPrice(
					"G", null, promo, null, null, tier, TODAY);
			assertThat(r).isEqualTo(tier);
		}

		@Test
		@DisplayName("비HH + 기간 내 → 프로모션가")
		void nonHh_withinPeriod_usesPromo() {
			long tier = 5000L;
			long promo = 3000L;
			LocalDate start = TODAY.minusDays(1);
			LocalDate end = TODAY.plusDays(1);
			long r = PromotionPriceApplicator.resolveProductPrice(
					"G", true, promo, start, end, tier, TODAY);
			assertThat(r).isEqualTo(promo);
		}

		@Test
		@DisplayName("비HH + 시작일만(당일 이후) → 프로모션가")
		void nonHh_startOnlyFromToday_usesPromo() {
			long tier = 5000L;
			long promo = 3000L;
			long r = PromotionPriceApplicator.resolveProductPrice(
					"G", true, promo, TODAY, null, tier, TODAY);
			assertThat(r).isEqualTo(promo);
		}

		@Test
		@DisplayName("비HH + 시작일만(당일 이전) → 기간 밖 → 등급가")
		void nonHh_startOnlyBeforeToday_usesTier() {
			long tier = 5000L;
			long promo = 3000L;
			long r = PromotionPriceApplicator.resolveProductPrice(
					"G", true, promo, TODAY.plusDays(1), null, tier, TODAY);
			assertThat(r).isEqualTo(tier);
		}

		@Test
		@DisplayName("비HH + 종료일만(당일까지) → 프로모션가")
		void nonHh_endOnlyUntilToday_usesPromo() {
			long tier = 5000L;
			long promo = 3000L;
			long r = PromotionPriceApplicator.resolveProductPrice(
					"G", true, promo, null, TODAY, tier, TODAY);
			assertThat(r).isEqualTo(promo);
		}

		@Test
		@DisplayName("비HH + 종료일만(어제까지) → 등급가")
		void nonHh_endOnlyBeforeToday_usesTier() {
			long tier = 5000L;
			long promo = 3000L;
			long r = PromotionPriceApplicator.resolveProductPrice(
					"G", true, promo, null, TODAY.minusDays(1), tier, TODAY);
			assertThat(r).isEqualTo(tier);
		}

		@Test
		@DisplayName("프로모션가 null이면 적용 시 0원")
		void promotionPriceNull_whenApplied_isZero() {
			long tier = 5000L;
			long r = PromotionPriceApplicator.resolveProductPrice(
					"G", true, null, null, null, tier, TODAY);
			assertThat(r).isZero();
		}
	}

	@Nested
	@DisplayName("isWithinPromotionPeriod")
	class WithinPeriod {

		@Test
		void bothNull_alwaysTrue() {
			assertThat(PromotionPriceApplicator.isWithinPromotionPeriod(null, null, TODAY))
					.isTrue();
		}

		@Test
		void onStartInclusive() {
			assertThat(PromotionPriceApplicator.isWithinPromotionPeriod(TODAY, null, TODAY))
					.isTrue();
		}

		@Test
		void onEndInclusive() {
			assertThat(PromotionPriceApplicator.isWithinPromotionPeriod(null, TODAY, TODAY))
					.isTrue();
		}
	}

	@Nested
	@DisplayName("isPromotionPeriodEnded")
	class PromotionPeriodEnded {

		@Test
		@DisplayName("종료일 NULL → 만료 아님")
		void endNull_notEnded() {
			assertThat(PromotionPriceApplicator.isPromotionPeriodEnded(null, TODAY)).isFalse();
		}

		@Test
		@DisplayName("종료일 당일 → 만료 아님")
		void onEnd_notEnded() {
			assertThat(PromotionPriceApplicator.isPromotionPeriodEnded(TODAY, TODAY)).isFalse();
		}

		@Test
		@DisplayName("종료일 어제 → 만료")
		void afterEnd_ended() {
			assertThat(PromotionPriceApplicator.isPromotionPeriodEnded(TODAY.minusDays(1), TODAY))
					.isTrue();
		}
	}

	@Nested
	@DisplayName("resolveMarginCostPrice")
	class ResolveMarginCostPrice {

		private static final Long HQ = 580_000L;
		private static final Long H_PROMO = 2_000L;

		@Test
		@DisplayName("진행중(플래그 ON + 기간 내 + H가>0) → H프로모션가")
		void activePromo_returnsManufacturerPrice() {
			Long cost = PromotionPriceApplicator.resolveMarginCostPrice(
					true,
					H_PROMO,
					TODAY.minusDays(1),
					TODAY.plusDays(1),
					HQ,
					TODAY);
			assertThat(cost).isEqualTo(H_PROMO);
		}

		@Test
		@DisplayName("플래그 OFF → 본부가")
		void flagOff_returnsHq() {
			Long cost = PromotionPriceApplicator.resolveMarginCostPrice(
					false, H_PROMO, null, null, HQ, TODAY);
			assertThat(cost).isEqualTo(HQ);
		}

		@Test
		@DisplayName("기간 밖 → 본부가")
		void outsidePeriod_returnsHq() {
			Long cost = PromotionPriceApplicator.resolveMarginCostPrice(
					true,
					H_PROMO,
					TODAY.plusDays(1),
					TODAY.plusDays(10),
					HQ,
					TODAY);
			assertThat(cost).isEqualTo(HQ);
		}

		@Test
		@DisplayName("H프로모션가 null → 본부가")
		void nullPromoPrice_returnsHq() {
			Long cost = PromotionPriceApplicator.resolveMarginCostPrice(
					true, null, null, null, HQ, TODAY);
			assertThat(cost).isEqualTo(HQ);
		}

		@Test
		@DisplayName("H프로모션가 0 → 본부가")
		void zeroPromoPrice_returnsHq() {
			Long cost = PromotionPriceApplicator.resolveMarginCostPrice(
					true, 0L, null, null, HQ, TODAY);
			assertThat(cost).isEqualTo(HQ);
		}

		@Test
		@DisplayName("진행중 원가로 마진 수치: (sell-H)/H*100")
		void activeCost_marginFormulaUsesHPromo() {
			Long cost = PromotionPriceApplicator.resolveMarginCostPrice(
					true, H_PROMO, null, null, HQ, TODAY);
			assertThat(cost).isEqualTo(H_PROMO);
			// (649600 - 2000) / 2000 * 100 = 32380
			long sell = 649_600L;
			double margin = (sell - cost) * 100.0 / cost;
			assertThat(margin).isEqualTo(32_380.0);
		}

		@Test
		@DisplayName("일반 원가로 마진 수치: (sell-hq)/hq*100")
		void inactiveCost_marginFormulaUsesHq() {
			Long cost = PromotionPriceApplicator.resolveMarginCostPrice(
					false, H_PROMO, null, null, HQ, TODAY);
			assertThat(cost).isEqualTo(HQ);
			// (649600 - 580000) / 580000 * 100 ≈ 12.00
			long sell = 649_600L;
			double margin = Math.round((sell - cost) * 10000.0 / cost) / 100.0;
			assertThat(margin).isEqualTo(12.0);
		}
	}
}
