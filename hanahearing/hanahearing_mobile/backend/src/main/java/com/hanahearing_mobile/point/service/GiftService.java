package com.hanahearing_mobile.point.service;

import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.common.exception.failure.FieldViolation;
import com.hanahearing_mobile.point.domain.Gift;
import com.hanahearing_mobile.point.domain.GiftCoupon;
import com.hanahearing_mobile.point.domain.PointBalance;
import com.hanahearing_mobile.point.domain.PointHistory;
import com.hanahearing_mobile.point.domain.PointPurpose;
import com.hanahearing_mobile.point.dto.response.GiftItemResponse;
import com.hanahearing_mobile.point.dto.response.GetGiftListResponse;
import com.hanahearing_mobile.point.dto.response.GetMyGiftCouponsResponse;
import com.hanahearing_mobile.point.dto.response.MyGiftCouponResponse;
import com.hanahearing_mobile.point.dto.response.RedeemGiftResponse;
import com.hanahearing_mobile.point.dto.response.UseGiftCouponResponse;
import com.hanahearing_mobile.point.exception.PointExceptionCode;
import com.hanahearing_mobile.point.mapper.PointMapper;
import com.hanahearing_mobile.point.policy.GiftCatalogPolicy;
import com.hanahearing_mobile.point.policy.PointMilestonePolicy;
import com.hanahearing_mobile.point.repository.PointBalanceRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 기프트 카탈로그·교환·쿠폰함 */
@Service
@RequiredArgsConstructor
public class GiftService {

	private final PointMapper pointMapper;
	private final PointBalanceRepository pointBalanceRepository;
	private final MoAppCodeAuthMapper moAppCodeAuthMapper;

	@Transactional(readOnly = true)
	public GetGiftListResponse getGiftList(String code) {
		Long appCodeId = resolveAppCodeId(code);
		long balance = pointBalanceRepository.findEffectiveBalance(appCodeId);
		List<GiftItemResponse> gifts = pointMapper.selectGiftList().stream()
				.map(gift -> toGiftItem(gift, balance))
				.toList();
		return GetGiftListResponse.builder().gifts(gifts).build();
	}

	@Transactional(readOnly = true)
	public GetMyGiftCouponsResponse getMyGiftCoupons(String code) {
		Long appCodeId = resolveAppCodeId(code);
		LocalDateTime now = LocalDateTime.now();
		List<MyGiftCouponResponse> coupons =
				pointMapper.selectGiftCouponsByAppCodeId(appCodeId).stream()
						.map(row -> toCouponResponse(row, now))
						.toList();
		return GetMyGiftCouponsResponse.builder().coupons(coupons).build();
	}

	@Transactional
	public RedeemGiftResponse redeemGift(String code, Long giftId) {
		Long appCodeId = resolveAppCodeId(code);
		Gift gift = pointMapper.selectGiftById(giftId);
		if (gift == null) {
			throw CommonException.of(
					PointExceptionCode.GIFT_NOT_FOUND,
					FieldViolation.notFound("giftId", String.valueOf(giftId)));
		}
		if (GiftCatalogPolicy.isCashExchangeCatalog(gift.getCode())) {
			throw CommonException.of(
					PointExceptionCode.CASH_EXCHANGE_NOT_ALLOWED,
					FieldViolation.invalidFormat("giftId", String.valueOf(giftId)));
		}

		String appCode = resolveAppCode(appCodeId);
		PointBalance balance = pointBalanceRepository.lockOrCreate(appCodeId, appCode);
		if (!gift.isRedeemableWith(balance.effectiveBalance())) {
			throw CommonException.of(
					PointExceptionCode.INSUFFICIENT_BALANCE,
					FieldViolation.insufficientBalance(
							String.valueOf(gift.getPrice()),
							String.valueOf(balance.effectiveBalance())));
		}

		LocalDateTime expiredAt =
				LocalDateTime.now().plusDays(PointMilestonePolicy.GIFT_COUPON_VALID_DAYS);
		GiftCoupon coupon = GiftCoupon.builder()
				.appCodeId(appCodeId)
				.giftId(gift.getGiftId())
				.code(generateCouponCode())
				.expiredAt(expiredAt)
				.build();
		pointMapper.insertGiftCoupon(coupon);

		String detail = PointHistory.composeDetail("GIFT_REDEEM", gift.getName());
		PointHistory history = balance.redeem(
				coupon.getGiftCouponId(), gift.getPrice(), PointPurpose.EXCHANGE, detail);
		history.markCreatedNow();
		pointBalanceRepository.save(balance, history);

		return RedeemGiftResponse.builder()
				.giftCouponId(coupon.getGiftCouponId())
				.giftName(gift.getName())
				.deductedPoints(gift.getPrice())
				.remainingBalance(balance.effectiveBalance())
				.expiredAt(expiredAt)
				.build();
	}

	/** 쿠폰 사용 완료 처리 — 센터 방문 후 고객 확인용 */
	@Transactional
	public UseGiftCouponResponse useGiftCoupon(String code, Long giftCouponId) {
		Long appCodeId = resolveAppCodeId(code);
		GiftCoupon coupon = pointMapper.selectGiftCouponById(giftCouponId, appCodeId);
		if (coupon == null) {
			throw CommonException.of(
					PointExceptionCode.COUPON_NOT_FOUND,
					FieldViolation.notFound("giftCouponId", String.valueOf(giftCouponId)));
		}
		if (!coupon.isAvailableAt(LocalDateTime.now())) {
			throw CommonException.of(
					PointExceptionCode.COUPON_NOT_AVAILABLE,
					FieldViolation.invalidFormat("giftCouponId", String.valueOf(giftCouponId)));
		}

		LocalDateTime usedAt = LocalDateTime.now();
		int updated = pointMapper.markGiftCouponUsed(giftCouponId, appCodeId, usedAt);
		if (updated == 0) {
			throw CommonException.of(
					PointExceptionCode.COUPON_NOT_AVAILABLE,
					FieldViolation.invalidFormat("giftCouponId", String.valueOf(giftCouponId)));
		}

		Gift gift = pointMapper.selectGiftById(coupon.getGiftId());
		return UseGiftCouponResponse.builder()
				.giftCouponId(giftCouponId)
				.giftName(gift != null ? gift.getName() : "쿠폰")
				.usedAt(usedAt)
				.build();
	}

	private GiftItemResponse toGiftItem(Gift gift, long balance) {
		long price = gift.getPrice() != null ? gift.getPrice() : 0L;
		boolean redeemable = GiftCatalogPolicy.isCashExchangeCatalog(gift.getCode())
				? balance >= GiftCatalogPolicy.CASH_EXCHANGE_MIN_POINTS
				: gift.isRedeemableWith(balance);
		return GiftItemResponse.builder()
				.giftId(gift.getGiftId())
				.code(gift.getCode())
				.name(gift.getName())
				.description(gift.getDescription())
				.price(price)
				.redeemable(redeemable)
				.build();
	}

	private MyGiftCouponResponse toCouponResponse(GiftCoupon coupon, LocalDateTime now) {
		Gift gift = pointMapper.selectGiftById(coupon.getGiftId());
		return MyGiftCouponResponse.builder()
				.giftCouponId(coupon.getGiftCouponId())
				.giftId(coupon.getGiftId())
				.code(coupon.getCode())
				.giftCode(gift != null ? gift.getCode() : null)
				.giftName(gift != null ? gift.getName() : "쿠폰")
				.giftDescription(gift != null ? gift.getDescription() : null)
				.expiredAt(coupon.getExpiredAt())
				.used(coupon.isUsed())
				.available(coupon.isAvailableAt(now))
				.build();
	}

	private String generateCouponCode() {
		String part1 = UUID.randomUUID().toString().replace("-", "").substring(0, 4).toUpperCase();
		String part2 = UUID.randomUUID().toString().replace("-", "").substring(0, 4).toUpperCase();
		return "HH-" + part1 + "-" + part2;
	}

	private Long resolveAppCodeId(String code) {
		Long appCodeId = moAppCodeAuthMapper.selectAppCodeIdByCode(code);
		if (appCodeId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}
		return appCodeId;
	}

	private String resolveAppCode(Long appCodeId) {
		String appCode = moAppCodeAuthMapper.selectCodeByAppCodeId(appCodeId);
		if (appCode == null || appCode.isBlank()) {
			throw new CommonException(CommonExceptionCode.INTERNAL_SERVER_ERROR);
		}
		return appCode;
	}
}
