package com.hanahearing_mobile.point.controller;

import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import com.hanahearing_mobile.point.dto.response.GetGiftListResponse;
import com.hanahearing_mobile.point.dto.response.GetMyGiftCouponsResponse;
import com.hanahearing_mobile.point.dto.response.RedeemGiftResponse;
import com.hanahearing_mobile.point.dto.response.UseGiftCouponResponse;
import com.hanahearing_mobile.point.service.GiftService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 기프트 교환 API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/gift")
@Tag(name = "기프트", description = "모바일 기프트 교환 API")
public class GiftController {

	private final GiftService giftService;

	@GetMapping
	@Operation(summary = "교환 가능 기프트 목록")
	public GetGiftListResponse getGiftList(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return giftService.getGiftList(principal.getCode());
	}

	@GetMapping("/coupon/my")
	@Operation(summary = "내 쿠폰함")
	public GetMyGiftCouponsResponse getMyGiftCoupons(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return giftService.getMyGiftCoupons(principal.getCode());
	}

	@PostMapping("/{giftId}/redeem")
	@Operation(summary = "기프트 교환")
	public RedeemGiftResponse redeemGift(
			@AuthenticationPrincipal MobileAppPrincipal principal,
			@PathVariable Long giftId) {
		return giftService.redeemGift(principal.getCode(), giftId);
	}

	@PostMapping("/coupon/{giftCouponId}/use")
	@Operation(summary = "쿠폰 사용 완료 처리")
	public UseGiftCouponResponse useGiftCoupon(
			@AuthenticationPrincipal MobileAppPrincipal principal,
			@PathVariable Long giftCouponId) {
		return giftService.useGiftCoupon(principal.getCode(), giftCouponId);
	}
}
